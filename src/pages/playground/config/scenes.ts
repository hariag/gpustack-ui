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
  'ja-JP': [
    [
      '小さなサーバー室',
      '白い台に並ぶ青いサーバーラックのミニチュア。金属の枠、淡い青のライト。柔らかい影のアイソメトリック写真。文字なし。',
      '小さなサーバー室の通路をゆっくり進むカメラ。青いライトが順番に点灯する。ワンカット、文字なし。'
    ],
    [
      '見守るロボット',
      'サーバー脇に立つ丸い白いロボット。黒いバイザーの奥で笑う青い目、頭に金色の稲妻。陶器の質感、文字なし。',
      '丸い白いロボットが首をかしげてまばたきをすると、頭の金色の稲妻が光る。固定カメラ、文字なし。'
    ],
    [
      '光のパルス',
      '紺の背景。扇形の透明な光ファイバーの先端が青緑色に光る。浅い被写界深度のマクロ写真。文字なし。',
      '透明な光ファイバーを青緑の光が左から右に進む。先端が順番に光る。背景は紺色、マクロ撮影、文字なし。'
    ]
  ],
  'ru-RU': [
    [
      'Мини-ЦОД',
      'Две миниатюрные синие серверные стойки на белом подиуме. Металл, мягкое освещение и длинные тени. Изометрия, без текста.',
      'Камера плавно движется по проходу миниатюрного ЦОД. Синие индикаторы загораются по очереди. Без текста.'
    ],
    [
      'Робот на смене',
      'Круглый белый робот рядом с сервером. Голубые глаза за чёрным стеклом и золотая молния на голове. Матовая керамика, без текста.',
      'Белый робот наклоняет голову и моргает. На голове светится маленькая золотая молния. Неподвижная камера, без текста.'
    ],
    [
      'Световой импульс',
      'На тёмно-синем фоне светятся голубые точки на концах прозрачных оптоволоконных нитей. Макросъёмка, без текста.',
      'Голубой импульс движется по оптоволокну слева направо. Концы нитей загораются по очереди. Макросъёмка, без текста.'
    ]
  ],
  'tr-TR': [
    [
      'Mini veri merkezi',
      'Beyaz bir kaide üzerinde iki minyatür mavi sunucu kabini. Fırçalanmış metal ve yumuşak gölgeler. İzometrik ürün fotoğrafı, yazısız.',
      'Kamera minyatür sunucu koridorunda yavaşça ilerlerken mavi ışıklar sırayla yanıyor. Tek plan, yazısız.'
    ],
    [
      'Nöbetçi robot',
      'Sunucunun yanında beyaz, yuvarlak bir robot. Siyah camın arkasında gülümseyen mavi gözler, başında altın bir şimşek. Mat seramik, yazısız.',
      'Beyaz robot başını eğip gözlerini kırpıyor ve başındaki altın şimşek parlıyor. Sabit kamera, yazısız.'
    ],
    [
      'Işık darbesi',
      'Lacivert arka planda saydam optik liflerin uçlarında mavi ışık noktaları. Sığ alan derinliği, makro çekim, yazısız.',
      'Turkuaz ışık darbesi saydam optik liflerde soldan sağa ilerliyor. Lif uçları sırayla parlıyor. Makro çekim, yazısız.'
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
