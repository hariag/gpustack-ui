export type SceneType = 'image' | 'video';
type Scene = [title: string, image: string, video: string];

const scenes: Record<string, Scene[]> = {
  'zh-CN': [
    [
      '微缩机房',
      '白色展台上，两台宝蓝色微型服务器并排放置，磨砂金属边框，侧面透出浅蓝灯光。等距产品摄影，暖白背景，柔和长影，无文字。',
      '镜头沿着微缩机房的过道缓慢向前移动，两侧的蓝色指示灯依次点亮。固定焦距，运动平稳，没有人物和文字。'
    ],
    [
      '小闪值班',
      '一只圆滚滚的白色小机器人站在机柜旁，黑色玻璃面罩上亮着弯月形的蓝眼睛，头顶一枚金色小闪电。哑光陶瓷，桌面玩具摄影，无文字。',
      '白色圆形机器人小闪在蓝色机柜旁轻轻歪头，面罩上的蓝眼睛眨了一下，头顶的金色小闪电亮起。固定镜头，柔和灯光，无文字。'
    ],
    [
      '光纤脉冲',
      '深蓝背景上，透明光纤组成弧形，纤维末端泛着细小的青蓝光点，近距离微距摄影，浅景深，画面简洁，无文字。',
      '一束青蓝色光沿透明光纤从左向右滑过，末端的光点依次亮起。微距镜头，深蓝背景，连续平滑的单镜头，无文字。'
    ]
  ],
  'en-US': [
    [
      'Mini data center',
      'Two miniature cobalt server racks on a white plinth. Brushed metal frames, subtle blue lights, isometric product photography and soft long shadows. No lettering.',
      'A steady camera moves down a miniature server aisle as blue lights turn on in sequence. Single shot, no people, no text.'
    ],
    [
      'Flash on duty',
      'A tiny round white robot beside a server rack. Smiling blue eyes behind a black glass visor and a gold lightning bolt on its head. Matte ceramic collectible, soft studio light. No text.',
      'A round white robot tilts its head beside a cobalt server rack, blinks its blue eyes and lights up a tiny golden bolt. Locked camera, soft light. No text.'
    ],
    [
      'Fiber pulse',
      'A fan of fine transparent optical fibers, cyan pinpoints of light at the ends, deep navy background. Macro photography with shallow depth of field, no text.',
      'One cyan pulse travels from left to right through clear optical fibers. The tips light up in sequence. Deep blue backdrop, steady macro shot, no text.'
    ]
  ],
  'ko-KR': [
    [
      '미니어처 서버실',
      '흰색 전시대 위에 코발트블루 미니어처 서버 두 대가 나란히 놓여 있다. 무광 금속 프레임과 은은한 푸른 조명. 등각 투영 구도의 제품 사진, 따뜻한 흰색 배경과 길고 부드러운 그림자. 글자 없음.',
      '카메라가 미니어처 서버실 통로를 따라 천천히 전진하면 양쪽의 파란 표시등이 차례로 켜진다. 초점 거리가 일정하고 움직임이 부드럽다. 사람과 글자 없음.'
    ],
    [
      '근무 중인 Flash',
      '서버 랙 옆에 서 있는 작고 둥근 흰색 로봇. 검은 유리 바이저 뒤에서 초승달 모양의 파란 눈이 빛나고 머리 위에는 작은 금빛 번개가 있다. 무광 세라믹 재질, 탁상용 장난감 사진. 글자 없음.',
      '둥근 흰색 로봇 Flash가 파란 서버 랙 옆에서 고개를 살짝 기울이고 파란 눈을 한 번 깜박이자 머리 위의 금빛 번개가 켜진다. 고정 카메라와 부드러운 조명. 글자 없음.'
    ],
    [
      '광섬유 펄스',
      '짙은 남색 배경에 투명한 광섬유가 곡선을 그리고 끝마다 작은 청록색 빛이 맺힌다. 접사 사진, 얕은 피사계 심도, 간결한 구도. 글자 없음.',
      '청록색 빛이 투명한 광섬유를 따라 왼쪽에서 오른쪽으로 흐르면서 끝의 빛이 차례로 켜진다. 짙은 남색 배경, 부드러운 원테이크 접사. 글자 없음.'
    ]
  ],
  'ja-JP': [
    [
      '小さなサーバー室',
      '白い台に並ぶ青いサーバーラックのミニチュア。金属の枠、淡い青のライト。柔らかい影のアイソメトリック写真。文字なし。',
      '小さなサーバー室の通路をゆっくり進むカメラ。青いライトが順番に点灯する。ワンカット、文字なし。'
    ],
    [
      '見守り中の Flash',
      'サーバー脇に立つ丸い白いロボット。黒いバイザーの奥で笑う青い目、頭に金色の稲妻。陶器の質感、文字なし。',
      '丸い白いロボットの Flash が青いサーバーラックの隣で首をかしげてまばたきをすると、頭の金色の稲妻が光る。固定カメラ、文字なし。'
    ],
    [
      '光のパルス',
      '紺の背景。扇形の透明な光ファイバーの先端が青緑色に光る。浅い被写界深度のマクロ写真。文字なし。',
      '透明な光ファイバーを青緑の光が左から右に進む。先端が順番に光る。背景は紺色、マクロ撮影、文字なし。'
    ]
  ]
};

export function sceneOptions(locale: string, type: SceneType) {
  return (scenes[locale] ?? scenes['en-US']).map(([label, image, video]) => ({
    label,
    prompt: type === 'image' ? image : video
  }));
}

export function suggestScene(locale: string, type: SceneType, current: string) {
  const options = sceneOptions(locale, type);
  const remaining = options.filter((item) => item.prompt !== current);
  const choice = remaining[Math.floor(Math.random() * remaining.length)];
  if (!current.trim() || options.some((item) => item.prompt === current))
    return choice.prompt;
  return current + '\n' + choice.prompt;
}
