// サイト全体で使う決まりごと。いまのサイト（build.js）と同じ値
export const SITE_URL = 'https://mamegurashi.com';
export const SITE_NAME = 'mameの穏やかなキッチン';
export const DEFAULT_DESC =
  'せいろごはんを中心に、毎日の暮らしの中で「作って、食べる」記録をまとめています。疲れた日も、がんばりすぎず、ちゃんと食べるための工夫や愛用品のこと。';
// ステマ規制（景品表示法）とAmazonアソシエイトで必要な広告の表示
export const AD_NOTICE = 'このサイトはアフィリエイト広告（Amazonアソシエイト含む）を掲載しています。';
export const CATEGORIES = ['1週間献立', 'せいろごはん', '暮らし'];
export const GA_ID = 'G-8MM6439TZJ';

// ---- トップページ ----
// いちばん上の大きな写真。リポジトリの images/ にある写真を指定する（あとで差し替えられる）
export const HERO_IMAGE = '/images/posts/3d4c5d1ae84280c5bcc4f52be1d24637.jpg';
// 大きな写真のどこを見せるか（横 縦）。縦を大きくするほど写真の下のほうが見える
export const HERO_POSITION = '50% 75%';
export const HERO_ALT = '台所に並んだ、大きさの違う2つのせいろ';

// 分類のボタン
export const CATEGORY_MENU = [
  { name: 'せいろごはん', en: 'SEIRO', href: `/?cat=${encodeURIComponent('せいろごはん')}`, icon: 'seiro' },
  { name: '1週間献立', en: 'WEEKLY MENU', href: `/?cat=${encodeURIComponent('1週間献立')}`, icon: 'menu' },
  { name: '暮らし', en: 'LIFE', href: `/?cat=${encodeURIComponent('暮らし')}`, icon: 'home' },
  { name: '愛用品', en: 'FAVORITES', href: '/tools', icon: 'heart' },
];

// キーワード。押すとその言葉で記事を探す。記事に出てくる言葉から選んでいる
export const KEYWORDS = ['せいろ', '献立', '朝ごはん', '副菜', '低脂質', 'ヘルシー', '時短', '作り置き', 'お弁当', '蒸し鶏', 'ストウブ', '防災'];

// ---- 記事の終わりの「この記事を書いた人」 ----
// image：プロフィールの写真（images/ に置いた写真のパス）。空のときは「m」の丸を出す
export const AUTHOR = {
  name: 'mame',
  image: '/images/profile/mame.jpg',
  text: [
    '管理栄養士。夫と小さな息子の3人で暮らしています。',
    'せいろを迎えてから、蒸すだけのごはんに助けられる毎日。',
    '忙しい日でも、がんばりすぎずにちゃんと食べられる工夫を、記事と動画で残しています。',
  ],
};
