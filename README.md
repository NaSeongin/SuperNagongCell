# 전기기능사 어드벤처

전기기능사 용어로 겨루는 학습 대전 웹게임 · 나주공업고등학교 팀 **슈퍼나공셀**

- 게임 주소(앱 받기): https://naseongin.github.io/SuperNagongCell/
- 바로 하기: https://naseongin.github.io/SuperNagongCell/game.html
- 지난 버전: https://naseongin.github.io/SuperNagongCell/versions/

## 파일
| 파일 | 하는 일 |
|---|---|
| `index.html` | 앱 받기 첫 화면 (안드로이드 설치 버튼 · 아이폰 안내 · 카카오톡 안내 · PC용 QR) |
| `game.html` | 최신 게임 (한 파일) |
| `versions/` | 버전별로 고치지 않고 남겨 둔 파일 |
| `manifest.webmanifest` · `sw.js` | 웹앱 설치 정보 · 폰에 저장해 두기 |
| `icons/` · `img/` | 임시 아이콘 · 첫 화면 그림 · QR |

## 새 버전 올리는 법
1. `game.html`을 새 버전으로 바꾸고, 같은 파일을 `versions/버전.html`로 추가
2. `versions/index.html` 목록에 한 줄 추가
3. `sw.js`의 `CACHE` 이름을 새 버전으로 (예: `ngadv-v3.1`) → 학생 폰의 옛 저장본이 바뀜
