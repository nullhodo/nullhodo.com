export type Locale = 'en' | 'ja';

export const translations = {
    en: {
        meta: {
            lang: 'en',
            ogLocale: 'en_US',
        },
        home: {
            title: 'nullhodo',
            description: "nullhodo's portfolio.",
            heading: 'nullhodo',
            aboutMeHeading: 'About me',
            aboutMeLines: [
                'Developer / Creator.',
                'I make generative art, interactive web applications,',
                'and more.',
            ],
            interestNetwork: 'Explore my interests',
            artworksHeading: 'Artworks',
            viewGallery: 'View Gallery',
            socialsHeading: 'Socials',
        },
        artworks: {
            title: 'Artworks | nullhodo',
            description: "nullhodo's artworks and generative sketches.",
            heading: 'Artworks',
            backToHome: 'Back to Home',
            searchOnX: 'See more on X',
            goldenRatioTitle: 'Golden Ratio Animation',
            goldenRatioDesc: [
                'A looping animation inspired by the golden spiral and golden rectangle, plus the generator that makes it.',
                'Made with p5.js.',
            ],
            badAppleTitle: 'Bad Apple on Console',
            badAppleDesc: [
                'A Bad Apple!! animation that plays',
                'in the browser console.',
            ],
            coinTossTitle: 'Coin Toss',
            coinTossDesc: [
                'A coin toss simulation.',
                'Made with Three.js.',
            ],
            otherSketchesHeading: 'Other Sketches',
            otherSketchesDesc: 'All of these were made with code!',
            play: 'Play',
            github: 'GitHub',
            youtube: 'Watch on YouTube',
        },
        banner: {
            message: '日本語版もあります',
            button: '日本語で表示',
            dismiss: '閉じる',
        },
    },
    ja: {
        meta: {
            lang: 'ja',
            ogLocale: 'ja_JP',
        },
        home: {
            title: 'nullhodo (なるほど)',
            description: 'nullhodo (なるほど) のポートフォリオWebサイト。',
            heading: 'nullhodo (なるほど)',
            aboutMeHeading: 'ひと',
            aboutMeLines: [
                'ソフトウェア開発者、クリエイター。',
                'ジェネラティブアート、インタラクティブなWebアプリケーションなど、',
                'さまざまなものを制作しています。',
            ],
            interestNetwork: '興味・関心',
            artworksHeading: 'つくったもの',
            viewGallery: 'ギャラリーを見る',
            socialsHeading: 'つながる',
        },
        artworks: {
            title: 'つくったもの | nullhodo (なるほど)',
            description: 'nullhodo (なるほど) の作品およびジェネラティブアートのスケッチ一覧。',
            heading: 'つくったもの',
            backToHome: 'ホームに戻る',
            searchOnX: 'Xで全作品を検索',
            goldenRatioTitle: 'Golden Ratio Animation',
            goldenRatioDesc: [
                '黄金螺旋と黄金長方形をモチーフにしたループアニメーション、そしてそのジェネレーター。',
                'p5.jsで制作。',
            ],
            badAppleTitle: 'Bad Apple on Console',
            badAppleDesc: [
                'ブラウザの開発者コンソール上で動く',
                'Bad Apple!! アニメーション。',
            ],
            coinTossTitle: 'Coin Toss',
            coinTossDesc: [
                'コイントスの3Dシミュレーション。',
                'Three.jsで制作。',
            ],
            otherSketchesHeading: 'その他',
            otherSketchesDesc: 'すべてプログラムで作ったものです。',
            play: 'あそぶ',
            github: 'GitHub',
            youtube: 'YouTubeで見る',
        },
        banner: {
            message: '日本語版もあります',
            button: '日本語で表示',
            dismiss: '閉じる',
        },
    },
} as const;
