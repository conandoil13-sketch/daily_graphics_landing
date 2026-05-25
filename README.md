# LOG Landing Page

`Life Of Graphics`, 줄여서 `LOG`를 소개하는 단일 스크롤 브랜드 페이지입니다.

로컬 미리보기:

```bash
python3 -m http.server 8002
```

브라우저에서 엽니다.

```txt
http://[::1]:8002/
```

## File Structure

```txt
index.html          페이지 구조, 텍스트, 이미지 자리
styles.css          레이아웃, 이미지 규격, 반응형, 시각 스타일
script.js           스크롤 모션, reveal, 임시 픽셀 그래픽 생성
assets/             이미지와 브랜드 소스
README.md           편집 가이드
```

## Assets Folder

이미지는 아래 폴더에 용도별로 넣습니다.

```txt
assets/
  hero/         첫 화면 Image Area 01 대표 이미지
  screenshots/  System 섹션 앱 화면, 폰 목업, 실제 스크린샷
  showcase/     사용 장면, 스마트폰 합성, 전시 연출 이미지
  qr/           Access LOG 섹션 QR 코드 이미지
  archive/      Generated Graphics 4열 그리드 썸네일
  brand/        로고, 심볼, 아이콘, 브랜드 그래픽
```

HTML에서 경로를 쓸 때는 `./assets/hero/example.png`처럼 작성합니다.

현재 04 `In Use` 섹션은 `assets/showcase/usage-scene-1.PNG`, `assets/showcase/phone-mockup-2.png`, `assets/showcase/exhibition-view-3.png`를 사용합니다.
06 `Generated Graphics` 섹션은 `assets/archive/archive1.png`, `archive2.png`, `archive3.png`처럼 `archive숫자.png` 규칙을 가진 파일을 자동으로 찾아 넣습니다. 현재 `script.js`는 `archive1.png`부터 `archive48.png`까지 확인하고, 실제 존재하는 파일만 앞에서부터 그리드에 표시합니다.
03 `Graphic Language` 섹션은 `assets/brand/logos2.svg`를 브랜드 로고 전시 블록으로 한 번 사용합니다.
05 `Access LOG` 섹션은 `assets/qr/qr-code.png`와 `assets/qr/qr-code2.png`를 QR 이미지로 사용합니다. 두 이미지는 같은 자리에서 14초 주기로 천천히 교차 페이드됩니다.

Hero 이미지는 자동 랜덤 선택을 위해 아래 이름을 사용합니다.

```txt
assets/hero/hero1.png
assets/hero/hero2.png
assets/hero/hero3.png
assets/hero/hero4.png
assets/hero/hero5.png
```

`script.js`는 위 파일 중 실제로 존재하는 이미지만 골라서 매번 로딩할 때 하나를 랜덤으로 보여줍니다. 현재는 `hero1.png`, `hero2.png`, `hero3.png`가 들어가 있고, 나중에 `hero4.png`부터 추가하면 자동 후보가 됩니다.

## Text Editing Map

대부분의 문구는 `index.html`에서 바로 수정합니다. 코드 주변에도 같은 내용의 주석을 달아두었습니다.

| 위치 | 수정할 코드 | 화면에서 바뀌는 곳 |
| --- | --- | --- |
| Header brand | `.brand-mark span`, `.brand-mark small` | 상단 왼쪽 `LOG / Life Of Graphics` |
| Header nav | `.site-header nav a` | 상단 오른쪽 `System / Archive / Access` |
| Hero kicker | `.hero-copy .kicker` | 첫 화면의 작은 빨간 라벨 |
| Hero title | `.hero-copy h1` | 첫 화면의 가장 큰 `LOG` |
| Hero line | `.hero-line` | 첫 화면의 굵은 한 줄 소개 |
| Hero meta | `.hero-meta span` | 첫 화면 하단의 작은 메타 라벨 3개 |
| Motion toggle | `[data-motion-toggle]` | 상단 오른쪽 모션 on/off 버튼 |
| Statement title | `.statement h2 span` | `Record / Translate / Archive` 큰 스크롤 문구 |
| Statement body | `.statement-copy p` | 섹션 01 오른쪽/아래 설명문 |
| System heading/body | `.system-copy article` | 앱 화면 옆 섹션 02 설명문 |
| Ribbon text | `.ribbon-line` | 어두운 배경에서 크게 흐르는 반복 문구 |
| Graphic Language | `.ribbon-copy h2`, `.ribbon-copy p` | 섹션 03 제목과 설명 |
| In Use | `.showcase-copy h2`, `.showcase-copy p` | 섹션 04 사용 장면/목업 이미지 설명 |
| Image captions | `.stage-label`, `.phone-visual span`, `.showcase-grid figure span` | 이미지 자리 위 검은 라벨 |
| QR section | `.access-copy h2`, `.access-copy p`, `.qr-placeholder span` | QR 안내 섹션 |
| Archive heading | `.archive-heading h2`, `.archive-heading p` | 4열 그래픽 그리드 위 제목/설명 |
| Archive item labels | `.archive-grid button[aria-label]` | 접근성 이름. 실제 화면에는 표시되지 않음 |

## Image Slots And Sizes

현재는 이미지가 모두 비어 있는 placeholder이거나 canvas 샘플입니다. 실제 이미지를 넣을 때는 아래 규격을 기준으로 준비하면 됩니다.

| 영역 | HTML 위치 | 권장 원본 비율 | 현재 표시 규격 |
| --- | --- | --- | --- |
| Image Area 01 | `.hero-stage`, `#random-hero-image` | 1:1 square, `1000 x 1000` 추천 | desktop `min(44vw, 620px)`, 최소 `320px` |
| Hero canvas source | `#hero-canvas` | 1:1 square | canvas `900 x 900` |
| App Screenshot Area | `.phone-visual` | 1:1 square | phone frame 안에서 정사각형 |
| Phone canvas source | `#phone-canvas` | 1:1 square | canvas `520 x 520` |
| Usage Scene 01 | `.showcase-grid figure:first-child` | 넓은 사용 장면, 4:3 또는 16:10 추천 | 2열 전체 폭, 최소 높이 `560px` |
| Phone Mockup 02, Exhibition View 03 | `.showcase-grid figure` | 스마트폰 합성/전시 컷, 4:3 또는 1:1 추천 | 2열 카드, 최소 높이 `420px` |
| QR Area | `.qr-placeholder` | 1:1 square | desktop max `340px`, mobile max `72vw` |
| Generated Graphics | `.archive-grid button` | 1:1 square | desktop 4열, mobile 2열 |

아카이브 이미지를 추가할 때는 코드 수정 없이 아래처럼 파일만 넣으면 됩니다.

```txt
assets/archive/archive4.png
assets/archive/archive5.png
assets/archive/archive6.png
```

더 많은 이미지를 쓰려면 `script.js`의 `ARCHIVE_MAX_ITEMS` 값을 늘립니다.

`Phone Mockup 02`처럼 원본 이미지 안에 여백이 큰 경우에는 `styles.css`의 `.showcase-contain img`에서 `width: 146%;` 값을 조절합니다. 숫자를 키우면 중앙 목업이 더 커지고, 줄이면 원본 이미지 전체가 더 많이 보입니다.

실제 이미지를 넣는 가장 단순한 방식:

```html
<figure data-reveal>
  <img src="./assets/showcase/usage-scene-1.PNG" alt="스마트폰에서 LOG를 사용하는 장면" />
  <span>Usage Scene 01</span>
</figure>
```

그 경우 `styles.css`에 아래 스타일을 추가하면 됩니다.

```css
.showcase-grid img,
.hero-stage img,
.phone-visual img,
.archive-grid img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
```

QR은 아래처럼 교체하면 됩니다.

```html
<div class="qr-placeholder" aria-label="QR 코드 이미지 자리" data-reveal>
  <img src="./assets/qr/qr-code.png" alt="LOG 접속 QR 코드" />
</div>
```

## Motion Notes

스크롤 모션은 `script.js`에서 관리합니다.

| 코드 | 역할 |
| --- | --- |
| `data-scene` | 섹션별 스크롤 진행도 계산 |
| `data-parallax` | 요소가 스크롤보다 느리거나 빠르게 따라오는 효과 |
| `data-reveal` | 화면에 들어오면 opacity/translate로 나타나는 효과 |
| `data-unlock` | System 섹션의 앱 이미지가 잠금 해제되듯 열리는 효과 |
| `--progress` | 전체 페이지 스크롤 진행도 |
| `--scene-progress` | 해당 섹션 내부 진행도 |
| `--unlock-progress` | System 이미지 reveal 전용 진행도 |

상단 오른쪽 `Motion` 버튼은 전시용 모션리스 토글입니다.

| 상태 | 의미 |
| --- | --- |
| `Motion` | 스크롤 기반 패럴랙스, reveal, unlock 모션 사용 |
| `Still` | 모션을 줄이고 정지형 레이아웃으로 표시 |

토글 값은 브라우저 `localStorage`의 `log-motionless`에 저장됩니다. 전시용 iMac에서 한 번 `Still`로 바꾸면 같은 브라우저에서는 새로고침 후에도 유지됩니다.

새로고침 시 브라우저가 이전 스크롤 위치를 복원하지 않도록 `history.scrollRestoration = "manual"`을 사용합니다. 전시 환경에서는 페이지를 다시 열거나 새로고침하면 항상 최상단 Hero에서 시작합니다.
이미지 로딩 후 브라우저가 중간 위치를 유지하려는 것을 막기 위해 `styles.css`에서 `overflow-anchor: none`도 적용합니다.

마우스를 따라오는 정사각형은 `.cursor-follower`입니다. `backdrop-filter: invert(1)`로 설정되어 있어 커서 주변의 이미지와 텍스트가 색상 반전 렌즈처럼 보입니다. `Still` 모드나 모바일 폭에서는 숨겨집니다.

모션이 너무 느리거나 빠르면 `script.js`의 아래 값들을 조정합니다.

```js
motion.page += (motion.targetPage - motion.page) * 0.12;
state.current += (state.target - state.current) * 0.11;
state.current += (state.target - state.current) * 0.1;
state.current += (state.target - state.current) * 0.085;
```

숫자가 커질수록 스크롤에 더 즉각 반응하고, 작아질수록 더 부드럽고 늦게 따라옵니다.

## Section Order

현재 페이지 흐름:

1. Hero: 브랜드명과 대표 그래픽
2. Statement: `Record / Translate / Archive`
3. System: 앱 화면과 입력 시스템 설명
4. Graphic Language: 리본 모션과 시각 언어 소개
5. In Use: 스마트폰 사용 장면, 합성 이미지, 전시 연출 이미지 영역
6. Access LOG: QR 자리
7. Generated Graphics: 현재까지 생성된 그래픽 4열 그리드
