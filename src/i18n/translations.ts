export const LOCALES = ['en', 'ja'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

export const translations = {
    en: {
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
            rollingMarble: {
                title: 'Rolling Marble Canvas',
                desc: [
                    'Tilt a wooden tray to roll marbles and paint with their ink trails.',
                    'Made with p5.js.',
                ],
            },
            shiftingJigsaw: {
                title: 'Shifting Jigsaw Matrix',
                desc: [
                    'A grid of jigsaw puzzle pieces whose borders keep shifting and sliding.',
                    'Made with p5.js.',
                ],
            },
            gridSnake: {
                title: 'Grid Snake',
                desc: [
                    'Snakes that cover a grid, with paths laid out by a random walk.',
                    'Made with p5.js.',
                ],
            },
            goldenRatio: {
                title: 'Golden Ratio Animation',
                desc: [
                    'A looping animation inspired by the golden spiral and golden rectangle, plus the generator that makes it.',
                    'Made with p5.js.',
                ],
            },
            badApple: {
                title: 'Bad Apple on Console',
                desc: [
                    'A Bad Apple!! animation that plays',
                    'in the browser console.',
                ],
            },
            coinToss: {
                title: 'Coin Toss',
                desc: [
                    'A coin toss simulation.',
                    'Made with Three.js.',
                ],
            },
            otherSketchesHeading: 'Other Sketches',
            otherSketchesDesc: 'All of these were made with code!',
            play: 'Play',
            github: 'GitHub',
            youtube: 'Watch on YouTube',
        },
        gallery: {
            previousImage: 'Previous image',
            nextImage: 'Next image',
            zoomedImage: 'Zoomed Sketch',
        },
        ogp: {
            imageAlt: 'The word なるほど written vertically beside the name nullhodo',
        },
    },
    ja: {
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
            rollingMarble: {
                title: 'Rolling Marble Canvas',
                desc: [
                    '木枠のトレイを傾けてビー玉を転がし、インクの軌跡で絵を描くジェネラティブアート。',
                    'p5.jsで制作。',
                ],
            },
            shiftingJigsaw: {
                title: 'Shifting Jigsaw Matrix',
                desc: [
                    '行列状に並んだジグソーパズルの境界線が、シフトとスライドを繰り返すキネティック・ジェネラティブアート。',
                    'p5.jsで制作。',
                ],
            },
            gridSnake: {
                title: 'Grid Snake',
                desc: [
                    'ランダムウォークで経路を決めたヘビが、グリッドを覆いつくすジェネラティブアート。',
                    'p5.jsで制作。',
                ],
            },
            goldenRatio: {
                title: 'Golden Ratio Animation',
                desc: [
                    '黄金螺旋と黄金長方形をモチーフにしたループアニメーション、そしてそのジェネレーター。',
                    'p5.jsで制作。',
                ],
            },
            badApple: {
                title: 'Bad Apple on Console',
                desc: [
                    'ブラウザの開発者コンソール上で動く',
                    'Bad Apple!! アニメーション。',
                ],
            },
            coinToss: {
                title: 'Coin Toss',
                desc: [
                    'コイントスの3Dシミュレーション。',
                    'Three.jsで制作。',
                ],
            },
            otherSketchesHeading: 'その他',
            otherSketchesDesc: 'すべてプログラムで作ったものです。',
            play: 'あそぶ',
            github: 'GitHub',
            youtube: 'YouTubeで見る',
        },
        gallery: {
            previousImage: '前の画像',
            nextImage: '次の画像',
            zoomedImage: '拡大スケッチ',
        },
        ogp: {
            imageAlt: '縦書きの「なるほど」と横書きの nullhodo',
        },
    },
} as const;
