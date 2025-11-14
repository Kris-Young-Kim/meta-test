# Vercel 배포 가이드

## 방법 1: Vercel CLI를 사용한 배포 (권장)

### 1단계: Vercel CLI 설치
```bash
npm i -g vercel
```

### 2단계: Vercel 로그인
```bash
vercel login
```

### 3단계: 프로젝트 배포
```bash
vercel
```

처음 배포 시:
- 프로젝트 이름 설정
- 배포 설정 확인

프로덕션 배포:
```bash
vercel --prod
```

## 방법 2: GitHub 연동을 통한 배포

### 1단계: GitHub에 프로젝트 푸시
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 2단계: Vercel 웹사이트에서 배포
1. [vercel.com](https://vercel.com) 접속
2. "Add New Project" 클릭
3. GitHub 저장소 선택
4. 프로젝트 설정:
   - Framework Preset: Next.js (자동 감지)
   - Root Directory: `./` (기본값)
   - Build Command: `npm run build` (자동)
   - Output Directory: `.next` (자동)
5. "Deploy" 클릭

## 방법 3: Vercel 대시보드에서 직접 배포

1. [vercel.com](https://vercel.com) 접속 및 로그인
2. "Add New Project" 클릭
3. "Import Git Repository" 또는 "Upload" 선택
4. 프로젝트 설정 후 배포

## 환경 변수 설정 (필요한 경우)

Vercel 대시보드에서:
1. 프로젝트 선택
2. Settings → Environment Variables
3. 필요한 환경 변수 추가

## 배포 후 확인사항

- ✅ Meta Pixel이 정상 작동하는지 확인
- ✅ 모든 페이지가 정상 로드되는지 확인
- ✅ `/get-started` 페이지가 정상 작동하는지 확인

## 유용한 명령어

```bash
# 배포 상태 확인
vercel ls

# 배포 로그 확인
vercel logs

# 프로젝트 정보 확인
vercel inspect

# 환경 변수 설정
vercel env add
```

