# Publishing Output Template

고객에게 화면 퍼블리싱 예시를 보여주기 위한 정적 HTML 뷰어 템플릿입니다.

## 실행

압축을 해제한 뒤 `index.html`을 브라우저에서 엽니다.

## 구조

```text
publishing_template/
  index.html
  config.js
  pages/
    01-login.html
    02-dashboard.html
    03-mobile-main.html
  assets/
    css/
      viewer.css
      screen.css
    js/
      viewer.js
    images/
  tools/
    generate_from_images.py
  docs/
    CUSTOMER_GUIDE.md
```

## 수정 포인트

### 1. 프로젝트명 변경

`config.js`에서 수정합니다.

```js
projectTitle: '고객사 시스템 화면 퍼블리싱 샘플',
projectSubtitle: '좌측 메뉴에서 화면을 선택하면 우측에 표시됩니다.',
```

### 2. 화면 목록 변경

`config.js`의 `pages` 배열에 화면을 추가합니다.

```js
{
  title: '01. 로그인',
  file: 'pages/01-login.html',
  group: '공통',
  width: 1440,
  height: 900
}
```

### 3. 이미지 기반 화면 추가

이미지를 `assets/images/`에 넣고, `pages/화면명.html`을 아래 형식으로 만듭니다.

```html
<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>화면명</title>
  <link rel="stylesheet" href="../assets/css/screen.css">
</head>
<body class="screen-page">
  <div class="screen-wrap">
    <img class="screen-image" src="../assets/images/화면이미지.png" alt="화면명">
  </div>
</body>
</html>
```

## 이미지 일괄 변환

Python과 Pillow가 있으면 이미지 폴더를 HTML 페이지로 자동 변환할 수 있습니다.

```bash
pip install pillow
python tools/generate_from_images.py --input ./raw-images --output . --title "A고객사 시스템 데모"
```

결과로 `pages/*.html`, `assets/images/*`, `config.js`가 자동 생성됩니다.

## 제공 기능

- 좌측 화면 리스트
- 화면명 검색
- 그룹 표시
- 우측 iframe 미리보기
- PC / Tablet / Mobile / 맞춤 / 원본 보기 모드
- 새 창 열기
- React, Node.js, 서버 불필요
