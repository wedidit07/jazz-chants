# Jazz Chants · Book 1 (20곡 전체 웹앱)

Jazz Chants Book 1 교재(`JazzChants_Book1_Mint`, 87 slides)의 **전체 20곡(Song 01 Ernie ~ Song 21 The Horse March)**으로
노래를 듣고, 따라 말하고, 문법 포인트를 익히고, 놀이처럼 활동(객관식·순서·짝잇기·빈칸·분류·찾기·따라쓰기)을 하는 독립 웹앱입니다.
빌드 없이 정적 파일(GitHub Pages)로 동작합니다.

- 라이브: https://wedidit07.github.io/jazz-chants/
- 구성: `index.html`, `css/style.css`, `js/data.js`(20곡 데이터), `js/app.js`
- 음원: `assets/audio/<곡 id>.mp3` (원본 MP3 20곡) + `assets/audio/sent_<곡 id>_<n>.mp3` (Today's Sentences 57개, `edge-tts en-US-JennyNeural`, rate -8%)
- 삽화·아이콘: `assets/img/look-<곡 id>.webp` (750×1000, 홈 카드 썸네일), `chip-<곡 id>-<n>.webp`, `sort-snow-is-hot-<n>.webp` (원본 PPTX에서 추출·경량화)
- 폰트: `assets/fonts/Pretendard-*.woff2`

## 수록 곡 (20곡 — Book 1 원본 번호 순; 원본에 18번은 없음)

| # | 유형 | 제목 | 쪽 | MP3 |
|---|------|------|----|-----|
| 01 | SONG | Ernie | p.4–7 | `ernie.mp3` |
| 02 | CHANT | Give Me a C | p.8–11 | `give-me-a-c.mp3` |
| 03 | SONG | The Sun Is Shining | p.12–15 | `the-sun-is-shining.mp3` |
| 04 | CHANT | Snow Is Hot | p.16–19 | `snow-is-hot.mp3` |
| 05 | CHANT | Stop That Noise! | p.20–23 | `stop-that-noise.mp3` |
| 06 | CHANT | I Found a Cow | p.24–27 | `i-found-a-cow.mp3` |
| 07 | SONG | The Hot Dog Song | p.28–31 | `the-hot-dog-song.mp3` |
| 08 | CHANT | I'm Mad at You | p.32–35 | `im-mad-at-you.mp3` |
| 09 | CHANT | I'm Always Right | p.36–39 | `im-always-right.mp3` |
| 10 | SONG | I've Got a Secret | p.40–43 | `ive-got-a-secret.mp3` |
| 11 | CHANT | Go Away! | p.44–47 | `go-away.mp3` |
| 12 | SONG | If You Go, I'll Go | p.48–51 | `if-you-go-ill-go.mp3` |
| 13 | CHANT | Who Is Sylvia? | p.52–55 | `who-is-sylvia.mp3` |
| 14 | CHANT | What Color Is the Sun? | p.56–59 | `what-color-is-the-sun.mp3` |
| 15 | SONG | Downtown | p.60–63 | `downtown.mp3` |
| 16 | CHANT | Where's Mine? Is This Mine? | p.64–67 | `wheres-mine-is-this-mine.mp3` |
| 17 | SONG | When I Was a Baby | p.68–71 | `when-i-was-a-baby.mp3` |
| 19 | SONG | I've Got a Friend Named Fia | p.72–75 | `ive-got-a-friend-named-fia.mp3` |
| 20 | CHANT | Mama! Mama! My Socks Don't Match! | p.76–79 | `mama-mama-my-socks-dont-match.mp3` |
| 21 | SONG | The Horse March | p.80–83 | `the-horse-march.mp3` |

진도(별·퀴즈·활동 상태)는 브라우저 `localStorage`(`jazzChantsBook1.v1`)에 저장됩니다.

- `Let's Sing!` 탭은 플레이어·낱말칩·가사만 있는 1열 집중 레이아웃(`.sing-main`, 최대 1080px 중앙 배치)입니다. 홈 카드 썸네일은 그대로 유지합니다.
- 완료 도장(진도 카드·스탬프·축하 모달·학습 완료 체크리스트)은 없습니다.
