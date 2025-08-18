# 환경설정

## 1. ESLint 및 Prettier 설정

- ESLint : 가장 안정적인 버전 8.x
- Prettier : 가장 안정적인 버전 3.x

```bash
npm i -D eslint@^8 \
  eslint-plugin-react@^7 \
  eslint-plugin-react-hooks@^4 \
  eslint-plugin-react-refresh@^0 \
  prettier@^3 \
  eslint-config-prettier@^9
```

- ESLint 9.x 버전에서 활용되는 패키지 삭제

```bash
npm rm @eslint/js globals
```

## 2. `.eslintrc.json` 생성

- `eslint.config.js` 파일은 반드시 제거

```json
{
  "root": true,
  "env": { "browser": true, "es2022": true },
  "ignorePatterns": ["dist/", "node_modules/"],
  "parserOptions": {
    "ecmaVersion": "latest",
    "sourceType": "module",
    "ecmaFeatures": { "jsx": true }
  },
  "plugins": ["react", "react-hooks", "react-refresh"],
  "extends": [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended",
    "prettier"
  ],
  "settings": { "react": { "version": "detect" } },
  // rules는 필요한 경우 추가
  "rules": {
    "react/react-in-jsx-scope": "off",
    "react-refresh/only-export-components": [
      "warn",
      { "allowConstantExport": true }
    ]
  }
}
```

## 3. `.prettierrc` 파일 생성

```
{
  "singleQuote": false,
  "semi": true,
  "useTabs": false,
  "tabWidth": 2,
  "trailingComma": "all",
  "printWidth": 80,
  "arrowParens": "avoid",
  "endOfLine": "auto"
}
```

### 3.1. `.prettierignore` (선택)

```
node_modules
dist
.eslintcache
```

## 4. VS Code 설정

- VS Code > 설정 >setting.json의 항목 내용 수정

```json
"eslint.useFlatConfig": false,
```

- `.vscode` 폴더 생성
- `settings.json` 파일 생성

```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll": "explicit"
  },
  "eslint.validate": [
    "javascript",
    "javascriptreact",
    "typescript",
    "typescriptreact"
  ]
}
```

- `.eslintrc.json` rules 추가

```json
  "rules": {
    "react-hooks/exhaustive-deps": "off",
  }
```
