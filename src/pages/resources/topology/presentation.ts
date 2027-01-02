import type { TopologyGraphNode } from './graph-utils';

// Page-specific copy, in the same order as the console's supported languages.
const words = {
  zoomIn: ['放大', 'Zoom in', '拡大', '확대'],
  zoomOut: ['缩小', 'Zoom out', '縮小', '축소'],
  fit: ['重置缩放', 'Reset zoom', '倍率をリセット', '확대/축소 초기화'],
  links: ['连线', 'Links', '接続', '연결선'],
  memory: ['显存', 'VRAM', 'GPU メモリ', 'GPU 메모리'],
  instance: [
    '模型实例',
    'Model instance',
    'モデルインスタンス',
    '모델 인스턴스'
  ],
  noAnomalies: [
    '当前没有异常资源',
    'No anomalies in this view',
    '異常なリソースはありません',
    '이 보기에 이상이 있는 리소스가 없습니다.'
  ],
  incoming: ['直接上游', 'Upstream', '直接の上流', '직접 연결된 상위 노드'],
  outgoing: ['直接下游', 'Downstream', '直接の下流', '직접 연결된 하위 노드'],
  worker_unhealthy: [
    '节点异常',
    'Unhealthy worker',
    'ワーカーノード異常',
    '워커 노드 이상'
  ],
  device_error: ['设备异常', 'Device fault', 'デバイス異常', '장치 오류'],
  high_temperature: ['温度过高', 'High temperature', '高温', '온도 과다'],
  memory_overloaded: [
    '显存使用率过高',
    'High VRAM usage',
    'GPU メモリ使用率が高い',
    'GPU 메모리 사용률 과다'
  ],
  core_overloaded: [
    '核心利用率过高',
    'High core utilization',
    'コア使用率が高い',
    '코어 사용률 과다'
  ]
};

export function topologyText(locale: string) {
  const index = ['zh', 'en', 'ja', 'ko'].indexOf(locale.split(/[-_]/)[0]);
  return (key: keyof typeof words) => words[key][index] ?? words[key][1];
}

export function overloadText(
  value: string,
  t: ReturnType<typeof topologyText>
) {
  return value
    .split(',')
    .map((reason) => {
      const key = reason.trim();
      if (key === 'device_unhealthy' || key === 'device_fault')
        return t('device_error');
      return Object.hasOwn(words, key) ? t(key as keyof typeof words) : key;
    })
    .join(' · ');
}

export function gpuIndex(node: TopologyGraphNode) {
  const value =
    node.metadata?.gpu_index ?? node.label.match(/:GPU(\d+)$/i)?.[1];
  return value != null && /^\d+$/.test(String(value)) ? String(value) : null;
}

export function gpuTitle(node: TopologyGraphNode) {
  const index = gpuIndex(node);
  if (index === null) return node.label;
  return ['GPU ' + index, node.metadata?.name].filter(Boolean).join(' · ');
}

export function memoryPercent(node: TopologyGraphNode) {
  const value = node.metadata?.memory_utilization_pct;
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.round(value * 10) / 10
    : null;
}

export function instanceDevices(
  incoming: string[],
  nodes: Map<string, TopologyGraphNode>
) {
  const devices = incoming
    .map((id) => nodes.get(id))
    .filter(
      (node): node is TopologyGraphNode =>
        node?.node_type === 'gpu_device' && gpuIndex(node) !== null
    );
  const multipleWorkers =
    new Set(devices.map((device) => device.metadata?.worker_id)).size > 1;
  if (multipleWorkers) return devices.length + ' GPU';
  return devices.length ? 'GPU ' + devices.map(gpuIndex).join(', ') : '';
}

// Keep the distinguishing random suffix and backend names visible. The two
// pieces always concatenate to the exact server label, even without ellipsis.
export function splitName(node: TopologyGraphNode) {
  const name = node.label;
  const tail = name.match(
    /(?:-(?:prefill|decode|router))?[-_/][\w.]{2,10}$/iu
  )?.[0];
  if (name.length < 18 || !tail) return [name, ''];
  return [name.slice(0, -tail.length), tail];
}
