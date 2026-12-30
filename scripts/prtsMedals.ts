import { setTimeout as delay } from 'node:timers/promises';

/** 读取「光荣之路」组件的数据源，转换为现有生成文件使用的两份列表。 */
const DATA_URL = new URL('https://prts.wiki/index.php');
DATA_URL.search = new URLSearchParams({ title: '光荣之路/data', action: 'raw' }).toString();
const ASSET_ORIGIN = 'https://torappu.prts.wiki';
const REQUEST_TIMEOUT_MS = 15_000;
const MAX_ATTEMPTS = 3;

/** 延用生成文件的名称和图片字段，图片地址同时是套组的稳定标识。 */
interface PrtsMedal {
  name: string;
  img: string;
}

interface PrtsMedalLists {
  MedalDataListMap: PrtsMedal[];
  MedalGroupList: PrtsMedal[];
}

/** PRTS 以 ID 为键返回对象，拒绝 HTML、数组和空值等异常响应。 */
const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const readMedal = (id: string, value: unknown, directory: 'medal_icon' | 'medal_diy'): PrtsMedal => {
  if (!isRecord(value) || value.id !== id || !/^[a-zA-Z0-9_-]+$/.test(id)
    || typeof value.name !== 'string' || !value.name.trim()) {
    throw new Error(`蚀刻章记录无效（${directory}：${id}）`);
  }
  return {
    name: value.name.replace(/\s+/g, ' ').trim(),
    img: `${ASSET_ORIGIN}/assets/${directory}/${id}.png`,
  };
};

/** 用活动分类确定套组范围，用源数据的套组顺序保持近期活动在前。 */
const parsePrtsMedals = (payload: unknown): PrtsMedalLists => {
  if (!isRecord(payload) || !isRecord(payload.medal) || !isRecord(payload.medalGroup)
    || !isRecord(payload.category)) {
    throw new Error('缺少蚀刻章、套组或分类数据');
  }
  const activity = payload.category.activityMedal;
  if (!isRecord(activity) || !isRecord(activity.subCategory)) {
    throw new Error('缺少活动奖章子分类');
  }

  const activityGroupIds = new Set<string>();
  for (const [categoryId, subCategory] of Object.entries(activity.subCategory)) {
    if (!isRecord(subCategory) || !Array.isArray(subCategory.medalGroup)) {
      throw new Error(`活动奖章子分类缺少套组列表：${categoryId}`);
    }
    const groupIds: unknown[] = subCategory.medalGroup;
    for (const groupId of groupIds) {
      if (typeof groupId !== 'string' || !Object.hasOwn(payload.medalGroup, groupId)) {
        throw new Error(`活动奖章子分类引用了无效套组：${categoryId} / ${typeof groupId === 'string' ? groupId : '未知 ID'}`);
      }
      activityGroupIds.add(groupId);
    }
  }

  const medals = Object.entries(payload.medal).map(([id, medal]) => readMedal(id, medal, 'medal_icon'));
  const groups = Object.entries(payload.medalGroup).reverse()
    .filter(([id]) => activityGroupIds.has(id))
    .map(([id, group]) => readMedal(id, group, 'medal_diy'));
  if (!medals.length || !groups.length) {
    throw new Error('蚀刻章或活动套组列表为空');
  }
  return { MedalDataListMap: medals, MedalGroupList: groups };
};

/** 两份列表共用一次响应，网络故障可重试，数据异常直接带来源报错。 */
export const getPrtsMedals = async (fetchData: typeof fetch = fetch): Promise<PrtsMedalLists> => {
  for (let attempt = 1; ; attempt++) {
    if (attempt > 1) await delay((attempt - 1) * 500);
    let response: Response;
    try {
      response = await fetchData(DATA_URL, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
    } catch (error: unknown) {
      if (attempt < MAX_ATTEMPTS) continue;
      throw new Error('请求 PRTS 光荣之路/data 失败', { cause: error });
    }

    if (!response.ok) {
      // 释放失败响应的正文，便于重试复用连接。
      await response.body?.cancel().catch(() => undefined);
      if (attempt < MAX_ATTEMPTS && (response.status === 429 || response.status >= 500)) continue;
      throw new Error(`请求 PRTS 光荣之路/data 失败（HTTP ${response.status}）`);
    }

    try {
      // action=raw 的 Content-Type 是 text/x-wiki，正文仍为 JSON。
      const payload: unknown = await response.json();
      return parsePrtsMedals(payload);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      throw new Error(`解析 PRTS 光荣之路/data 失败：${message}`, { cause: error });
    }
  }
};
