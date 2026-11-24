// 對應 POST /login、POST /login/verify 的回傳內容

export const mockLoginResponse = {
  token: "mock-token-9f2c3a7b-xxxx",
};

export const mockVerifyResponse = {
  valid: true,
  username: "demo",
};

// 模擬帳密驗證用（實際專案登入表單輸入任何帳密皆可登入時可忽略此設定）
export const mockCredentials = {
  username: "demo",
  password: "demo1234",
};
