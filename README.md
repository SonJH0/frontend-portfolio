# SonJH0의 첫 웹 포트폴리오

웹 개발을 배우는 SonJH0의 자기소개와 GitHub 공개 프로젝트를 담은 반응형 포트폴리오입니다. 순수 HTML, CSS, JavaScript로 만들었습니다. 프로젝트 목록에서 **Python**을 선택하면 이미 불러온 저장소 중 주 언어가 Python인 카드만 보입니다.

| 프로젝트 정보 | 위치 |
| --- | --- |
| 원본 코드 | 이 폴더의 `index.html`, `css/`, `js/`, `images/` |
| GitHub 저장소 URL | [SonJH0/frontend-portfolio](https://github.com/SonJH0/frontend-portfolio) |
| GitHub Pages 배포 URL | [포트폴리오 열기](https://sonjh0.github.io/frontend-portfolio/) |
| 스크린샷 | [공개 사이트를 Chrome에서 촬영한 화면](screenshots/) |

## 1. 로컬 실행

1. 압축 파일을 받았다면 먼저 압축을 풉니다. VS Code에서 **파일 → 폴더 열기**를 선택하고, `index.html`이 바로 보이는 `portfolio` 폴더를 엽니다.
2. 왼쪽 **확장** 메뉴에서 **Live Server**를 검색합니다. 게시자가 **Ritwick Dey**인 확장을 설치합니다. 이 프로젝트는 같은 확장을 추천하도록 설정되어 있습니다.
3. 파일 목록에서 `index.html`을 오른쪽 클릭한 뒤 **Open with Live Server**를 선택합니다. 또는 VS Code 오른쪽 아래의 **Go Live**를 누릅니다. 기본 주소는 `http://127.0.0.1:5500/`입니다. 다른 포트가 열리면 브라우저에 표시된 주소를 사용합니다.

웹페이지에는 설치할 패키지나 빌드 명령이 없습니다. Live Server는 개발 중 파일을 브라우저에 제공하고 저장할 때 새로고침해 주는 VS Code 도구입니다. 배포된 페이지는 방문자의 브라우저에서 HTML, CSS, JavaScript만으로 실행됩니다.

## 2. 화면 미리보기

**데스크톱 · 1440 × 960**. 인사말과 키캡 그림이 나란히 놓이고 상단에 전체 메뉴가 보입니다.

![데스크톱에서 본 인사말, 전체 메뉴와 소개 영역](screenshots/desktop.png)

**모바일 · 390 × 844**. 메뉴가 햄버거 버튼으로 바뀌고 그림이 인사말 아래로 이동합니다.

![모바일의 햄버거 버튼과 한 열로 배치된 첫 화면](screenshots/mobile.png)

**다크 모드 · 1440 × 960**. 테마를 바꾸고 새로고침한 뒤 촬영했습니다.

![어두운 배경과 밝은 글자로 바뀐 포트폴리오](screenshots/dark.png)

**GitHub 연동 화면**. 실제 응답으로 만든 카드에 언어, 이름, 설명, 수정일이 표시됩니다.

![GitHub 프로젝트 목록과 전체, Python, 그 외 필터](screenshots/projects.png)

## 3. 프로젝트 구조

| 순서 | 파일 | 역할 |
| --- | --- | --- |
| 1 | [index.html](index.html) | 읽는 순서를 인사 → 소개 → 기술 → 프로젝트 → 문의 → 소셜 링크로 잡고, 제목과 이동 목적지를 만듭니다. |
| 2 | [images/profile.png](images/profile.png) | GitHub 계정의 공개 프로필 이미지를 내려받아 About에 넣습니다. 첫 화면의 키캡 그림은 CSS로 그립니다. |
| 3 | [css/style.css](css/style.css) | 작은 화면의 한 열 레이아웃부터 만든 다음, 넓은 화면의 배치와 테마를 추가합니다. |
| 4 | [js/app.js](js/app.js) | 메뉴, 테마, 스크롤, 폼의 이벤트를 연결하고 화면을 갱신합니다. |
| 5 | [js/projects.js](js/projects.js) | GitHub에 요청을 보내고 요청 결과에 따라 Projects 영역을 다시 그립니다. |
| 6 | [.vscode/settings.json](.vscode/settings.json), [확장 추천](.vscode/extensions.json) | Live Server의 개발 주소와 추천 확장을 설정합니다. |
| 7 | [screenshots](screenshots/) | 크기별 동작과 오류 상황을 확인하고 실제 화면을 기록합니다. |

HTML의 `<link rel="stylesheet" href="css/style.css">`가 스타일을 불러옵니다. 두 JavaScript 파일은 `<script src="…" defer></script>`로 연결했습니다. `defer`를 쓰면 브라우저가 HTML을 끝까지 읽어 버튼을 만든 다음 스크립트를 실행합니다. 각 파일 경로는 현재 폴더 기준이므로 GitHub Pages의 저장소 하위 주소에서도 같은 구조를 사용합니다.

## 4. HTML과 CSS를 이렇게 설계한 이유

### HTML은 화면에 있는 것의 의미를 정합니다

**시맨틱 태그**는 내용의 역할을 나타내는 태그입니다. 예를 들어 화면 위쪽 링크 묶음을 `nav`로 표시하면 화면 읽기 프로그램도 그 영역을 탐색 메뉴로 찾을 수 있습니다.

| 태그 | 실제 위치와 선택 기준 |
| --- | --- |
| `header`, `nav` | 로고와 공통 조작 버튼은 머리말에, 여섯 이동 링크는 탐색 영역에 둡니다. |
| `main`, `section` | 본문 전체를 한 개의 main으로 묶고 Hero, About, Skills, Projects, Contact를 주제별 section으로 나눕니다. |
| `article` | 한 저장소의 이름·설명·언어·수정일은 그것만 떼어 읽어도 의미가 있으므로 독립된 article로 만듭니다. |
| `footer` | 저작권, GitHub 프로필과 처음으로 돌아가는 링크를 둡니다. |

메뉴의 `href="#projects"`와 섹션의 `id="projects"`가 짝입니다. Hero에는 인사말과 이동 버튼(CTA)이 있습니다. 프로필 이미지의 `alt`는 이미지를 볼 수 없는 사람에게 그 역할을 알려 줍니다. 문의 폼의 `<label for="email">`과 `<input id="email">`도 짝입니다. ‘이메일’ 글자를 클릭하면 해당 칸에 커서가 들어갑니다.

### CSS는 같은 내용을 화면에 어떻게 놓을지 정합니다

- **Flexbox**는 한 줄의 정렬에 적합합니다. `.bar`에서 로고와 메뉴, 버튼을 가로로 놓고 로고의 오른쪽 여백을 자동으로 채워 메뉴를 오른쪽에 둡니다.
- **Grid**는 여러 줄과 열로 이루어진 배치에 적합합니다. `.project-grid`의 `repeat(auto-fit, minmax(min(100%, 17rem), 1fr))`는 들어갈 수 있는 열 수를 자동으로 계산합니다. 각 열은 보통 최소 17rem을 확보하고 남은 폭을 나눕니다. 화면이 그보다 좁으면 열 하나가 화면 폭에 맞게 줄어듭니다.
- **모바일 퍼스트**는 작은 화면의 CSS를 기본값으로 쓴다는 뜻입니다. 768px 미만에서는 접히는 메뉴와 한 열 Hero를 씁니다. `min-width: 768px`부터 가로 메뉴와 두 열 Hero를, `min-width: 1024px`부터 넓은 간격과 카드 여백을 적용합니다.
- **CSS 변수**는 여러 곳이 함께 쓰는 값에 이름을 붙입니다. `:root`에는 색상, 글꼴, 간격이 있습니다. 예를 들어 본문의 배경은 `var(--paper)`를 사용하고, `[data-theme="dark"]`에서 그 값을 바꿉니다.
- 테마·메뉴·맨 위 버튼과 프로젝트 필터에 마우스를 올리면 배경과 테두리 색이 0.2초에 걸쳐 바뀝니다. CSS의 `:hover`가 마우스를 올린 상태를 나타내고, `transition`이 색을 부드럽게 바꿉니다. 필터를 클릭하면 해당 항목이 선택되고 프로젝트 목록이 바뀝니다.
- 주요 버튼과 카드는 마우스를 올리면 살짝 위로 움직입니다. 카드의 `box-shadow`는 배경과의 경계를 드러내고, 키보드로 이동할 때는 `:focus-visible` 테두리가 현재 위치를 알려 줍니다.

## 5. 클릭에서 화면 변화까지

**DOM**은 브라우저가 HTML을 읽고 만든 요소들의 구조입니다. JavaScript가 DOM에서 버튼을 찾아 클릭을 듣고, 값이나 속성을 바꾸면 화면에 반영됩니다. **상태**는 다음 화면을 결정하는 현재 값이고, **렌더링**은 그 값을 실제 화면에 표시하는 일입니다.

아래는 [app.js](js/app.js)의 테마 처리에서 핵심만 뽑은 예입니다. 원본에는 선택한 값을 저장하는 코드와 접근성 속성 갱신도 있습니다.

```js
const themeButton = document.querySelector('#theme-toggle');

themeButton.addEventListener('click', () => {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  renderTheme();
});
```

1. `querySelector`는 선택자에 맞는 첫 요소를 찾습니다. 여기서 `#`은 id를 뜻합니다. 여러 개를 찾을 때는 `querySelectorAll`을 씁니다.
2. `addEventListener`는 그 요소에 일어나는 일을 기다립니다. 여기서는 `click`입니다. `() => { … }`는 클릭했을 때 실행할 **화살표 함수**입니다.
3. 현재 테마가 `light`이면 `dark`를, 그 밖에는 `light`를 저장합니다. 아직은 JavaScript 안의 값만 바뀌었습니다.
4. `renderTheme()`이 HTML 최상위 요소의 `data-theme`를 갱신합니다. CSS가 그 속성에 대응하는 색을 쓰면서 화면이 바뀝니다.
5. `localStorage.setItem()`이 선택을 브라우저에 저장합니다. 다음에 같은 주소를 열면 `getItem()`으로 읽습니다. 다른 브라우저나 다른 사이트 주소는 별도의 저장 공간을 사용합니다.

### 이벤트에 따른 상태와 화면 변화

| 사건 | 무엇이 바뀌나 | 방문자가 보는 결과 |
| --- | --- | --- |
| 달 버튼 클릭 | `state.theme` | 배경, 글자, 버튼 아이콘이 바뀌고 새로고침 후에도 유지됩니다. |
| 모바일 메뉴 클릭 | `state.menuOpen` | `classList.toggle('active', state.menuOpen)`이 메뉴 표시 여부를 맞춥니다. 다시 클릭하거나 메뉴 항목을 누르거나 Esc를 누르면 닫힙니다. |
| GitHub 요청 시작·종료 | `projectState.status`, `repos`, `detail` | 로딩 문구 → 카드, 오류 안내 또는 빈 목록이 나타납니다. |
| 필터 클릭 | `projectState.filter` | 이미 받은 목록 중 전체, Python, 그 외에 해당하는 카드만 보입니다. |
| 폼에 글자 입력 | `state.errors[field.name]` | 해당 입력칸 아래에 오류 문구가 나타나거나 사라집니다. |

`const`는 변수 자체를 다시 대입하지 않을 때, `let`은 페이지 번호처럼 값 자체를 바꿔야 할 때 씁니다. `const state`여도 그 안의 `state.theme`는 변경할 수 있습니다. 이 프로젝트에서는 이벤트를 JS 파일에 모아 두었으므로 HTML 요소의 id에서 해당 동작을 찾아갈 수 있습니다.

### 스크롤, 클래스, 애니메이션

- 앵커를 누르면 브라우저가 같은 id의 요소로 이동합니다. `scroll-behavior: smooth`가 이동을 부드럽게 만들고 `scroll-padding-top`은 고정 헤더 아래에 제목이 보일 공간을 남깁니다.
- `scroll` 이벤트에서 `updateScroll()`이 높이를 읽습니다. **60px 이상**이면 헤더에 `classList.add('scrolled')`, 그보다 위에서는 `remove('scrolled')`를 적용합니다. **300px 이상**에서는 맨 위 버튼을 표시합니다. 버튼을 누르면 `window.scrollTo({ top: 0 })`가 실행됩니다.
- **Intersection Observer**는 요소가 화면 안에 얼마나 들어왔는지 알려 주는 브라우저 기능입니다. 이 프로젝트의 임계값은 **0.2**입니다. 요소 면적의 20% 이상이 보이면 `visible` 클래스를 붙여 한 번만 등장 효과를 실행합니다. 운영체제의 동작 줄이기 설정을 켜면 애니메이션과 부드러운 이동을 생략합니다.

## 6. GitHub 응답 한 개가 카드가 되는 과정

**API**는 다른 프로그램에 정해진 주소와 방식으로 데이터를 요청하는 창구입니다. 이 페이지에서 `loadProjects()`는 GitHub에 공개 저장소 목록을 요청하고, `renderProjects()`는 응답 상태에 맞게 화면을 갱신합니다. 목록을 받으면 `projectCard()`가 각 저장소의 정보를 카드로 만듭니다. [구현 코드](js/projects.js) · [실제 API 응답](https://api.github.com/users/SonJH0/repos?sort=updated&per_page=100&page=1)

1. 처음 열거나 **다시 시도**를 누르면 상태를 `loading`으로 정하고 로딩 문구부터 그립니다.
2. `fetch`가 목록을 요청합니다. `async` 함수 안의 `await`는 응답이 올 때까지 **그 함수의 다음 줄**을 기다리게 합니다. 그동안 방문자는 메뉴나 테마 버튼을 사용할 수 있습니다.
3. `response.ok`를 확인합니다. GitHub가 403 같은 HTTP 오류를 보내도 `fetch` 자체는 응답을 받을 수 있어서 이 확인이 필요합니다. 성공하면 `await response.json()`으로 JSON 데이터를 JavaScript 배열로 읽습니다. 한 페이지에 최대 100개를 받고 다음 페이지가 있다는 응답 헤더가 있으면 이어서 읽습니다.
4. 성공한 목록을 상태에 보관하고 렌더링합니다. **`filter`**는 조건에 맞는 저장소를 고릅니다. **`map`**은 각 저장소를 카드 HTML 문자열 하나로 바꿉니다. **`join('')`**으로 이어 붙이고 `innerHTML`로 카드 영역을 갱신합니다.
5. `projectCard({ name, description, language, updated_at })`의 중괄호는 **구조분해 할당**입니다. 객체에서 사용할 네 값만 이름으로 꺼냅니다. 역따옴표 안의 `${…}`는 값을 문장이나 HTML 안에 끼워 넣는 **템플릿 리터럴**입니다.
6. 카드 안의 외부 텍스트는 `escapeHtml()`로 처리합니다. 예를 들어 저장소 설명에 있는 `<`가 HTML 태그로 해석되지 않고 글자로 보입니다. 로딩 안내처럼 단순한 문구는 `textContent`로 넣습니다. **`forEach`**는 새 배열을 만들 필요 없이 각 필터 버튼에 이벤트를 연결할 때 씁니다.

| 상황 | 화면에서 확인할 결과 |
| --- | --- |
| 요청 중 | “프로젝트 로딩 중…” |
| 성공 | 실제 저장소 카드와 개수. 필터를 눌러도 새 API 요청은 발생하지 않습니다. |
| 성공했지만 목록이나 필터 결과가 비어 있음 | “표시할 프로젝트가 없습니다.” |
| 403·429, 다른 HTTP 오류, 연결 실패, 응답 시간 초과 | `try/catch`가 오류를 받아 “프로젝트를 불러올 수 없습니다”와 **다시 시도**를 표시합니다. 요청 제한 응답에는 잠시 후 재시도하라는 설명을 표시합니다. |

인증하지 않은 일반 REST API 요청의 기본 한도는 같은 IP 기준 시간당 60회입니다. 같은 공인 IP를 공유하는 환경에서는 여러 방문자의 요청이 이 한도에 함께 계산됩니다. [GitHub 공식 요청 한도 안내](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)

## 7. 문의 폼의 유효성 검사

`input`은 글자가 바뀔 때, `submit`은 제출을 시도할 때 발생합니다. `validateField()`는 한 칸을 검사해 오류 문장 또는 빈 문자열을 반환합니다. `renderField()`는 그 결과를 칸 아래에 표시합니다.

| 입력 상태 | 폼의 동작 |
| --- | --- |
| 필수 항목이 비었거나 공백만 있음 | `trim()`으로 앞뒤 공백을 제거한 뒤 검사합니다. 제출하면 잘못된 항목마다 오류를 표시하고, 첫 번째 오류가 있는 칸으로 커서를 옮깁니다. |
| 이메일 형식이 잘못됨 | `hello`를 입력하면 이메일 칸 아래에 형식 안내가 보입니다. `hello@example.com`으로 고치면 안내가 사라집니다. |
| 세 항목이 모두 유효함 | `event.preventDefault()`로 기본 전송을 막고 모든 필드를 다시 검사한 뒤, 같은 페이지에 성공 메시지를 표시합니다. 입력 내용은 브라우저 탭 안에서만 처리합니다. |

`required`와 `type="email"`은 각 필드의 의미를 전달합니다. 폼의 `novalidate`는 브라우저의 기본 오류 팝업을 꺼서 각 입력칸 옆에 지정한 안내 문구가 나타나도록 합니다.

## 8. 검증 결과

2026년 12월 10일, Chrome에서 공개된 GitHub Pages 주소를 열어 다음 동작을 확인했습니다.

| 항목 | 확인한 결과 |
| --- | --- |
| GitHub 연동 | 당시 공개 저장소 7개의 카드가 표시됐고 전체·Python·그 외 필터가 동작했습니다. 프로젝트 스크린샷은 실제 응답을 사용했습니다. |
| 요청 상태 | 테스트 브라우저에서 응답을 지연시키거나 403 또는 빈 배열로 대체해 로딩 문구, 오류 안내와 재시도 버튼, 빈 목록 안내를 확인했습니다. |
| 반응형 레이아웃 | 너비 320·390·767·768·1023·1024·1440px에서 가로 넘침과 메뉴 전환을 점검했습니다. |
| 테마와 탐색 | 새로고침 후에도 테마가 유지됐습니다. 모바일 메뉴 열기·닫기와 Esc, 앵커 이동, 프로필 이미지 표시, 스크롤 시 등장 효과를 확인했습니다. |
| 스크롤 경계 | 59px에서 60px로 이동할 때 헤더가 바뀌고, 299px에서 300px로 이동할 때 맨 위 버튼이 나타났습니다. |
| 문의 폼 | 빈 필드와 잘못된 이메일의 오류 안내, 정상 입력 후 성공 메시지를 확인했습니다. |

## 9. 배포 환경

GitHub Pages가 `main` 브랜치의 루트 폴더(`/`)에서 `index.html`을 제공합니다. 저장소의 **Settings → Pages**에서 배포 소스를 **Deploy from a branch**로 설정했습니다. 이후 `main`에 커밋하면 같은 주소로 다시 배포됩니다. [배포된 포트폴리오](https://sonjh0.github.io/frontend-portfolio/)

