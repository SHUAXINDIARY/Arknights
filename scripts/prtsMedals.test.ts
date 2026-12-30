import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getPrtsMedals } from './prtsMedals';

// 使用新版组件的 ID 索引和分类引用，覆盖跨子分类重复的套组。
const payload = {
  medal: {
    single_01: { id: 'single_01', name: '散章' },
    single_02: { id: 'single_02', name: '套组中的奖章' },
  },
  medalGroup: {
    oldGroup: { id: 'oldGroup', name: '旧活动套组' },
    newGroup: { id: 'newGroup', name: '  新活动  蚀刻章套组  ' },
    rogueGroup: { id: 'rogueGroup', name: '远行奖章套组' },
  },
  category: {
    activityMedal: {
      subCategory: {
        episodeMedal: { medalGroup: ['oldGroup', 'newGroup'] },
        periodMedal: { medalGroup: ['newGroup'] },
      },
    },
    rogueMedal: { subCategory: { _only: { medalGroup: ['rogueGroup'] } } },
  },
};

const rawResponse = (data: unknown): Response =>
  new Response(JSON.stringify(data), { headers: { 'Content-Type': 'text/x-wiki' } });

test('一次请求生成全量奖章和仅含活动分类的套组，保持图片地址及套组排序', async () => {
  let requests = 0;
  const lists = await getPrtsMedals(async (input, options) => {
    requests++;
    assert.ok(input instanceof URL);
    assert.equal(input.origin, 'https://prts.wiki');
    assert.equal(input.pathname, '/index.php');
    assert.equal(input.searchParams.get('title'), '光荣之路/data');
    assert.equal(input.searchParams.get('action'), 'raw');
    assert.ok(options?.signal);
    return rawResponse(payload);
  });
  assert.equal(requests, 1);
  assert.deepEqual(lists, {
    MedalDataListMap: [
      { name: '散章', img: 'https://torappu.prts.wiki/assets/medal_icon/single_01.png' },
      { name: '套组中的奖章', img: 'https://torappu.prts.wiki/assets/medal_icon/single_02.png' },
    ],
    MedalGroupList: [
      { name: '新活动 蚀刻章套组', img: 'https://torappu.prts.wiki/assets/medal_diy/newGroup.png' },
      { name: '旧活动套组', img: 'https://torappu.prts.wiki/assets/medal_diy/oldGroup.png' },
    ],
  });
});

test('临时 HTTP 错误后重试，永久 HTTP 错误直接报告状态码', async () => {
  let requests = 0;
  const lists = await getPrtsMedals(async () => ++requests === 1
    ? new Response('unavailable', { status: 503 })
    : rawResponse(payload));
  assert.equal(requests, 2);
  assert.equal(lists.MedalGroupList.length, 2);

  await assert.rejects(getPrtsMedals(async () => new Response(null, { status: 404 })), /光荣之路\/data.*HTTP 404/);
});

test('拒绝 HTML、空奖章列表和引用缺失的部分套组', async () => {
  await assert.rejects(getPrtsMedals(async () => new Response('<html>error</html>')), /解析 PRTS 光荣之路\/data 失败/);
  await assert.rejects(getPrtsMedals(async () => rawResponse({ ...payload, medal: {} })), /蚀刻章或活动套组列表为空/);
  await assert.rejects(getPrtsMedals(async () => rawResponse({
    ...payload,
    medalGroup: { oldGroup: payload.medalGroup.oldGroup },
  })), /引用了无效套组.*newGroup/);
});
