<script setup lang="ts">
import { Icon } from "@iconify/vue";
import { reactive, ref } from "vue";
import { useAuthStore } from "../stores/auth";
import { useRouter } from "vue-router";

const authStore = useAuthStore();
const router = useRouter();

const loading = ref<boolean>(false);

const loginInfo = reactive<{
  account: string;
  password: string;
}>({
  account: "",
  password: "",
});

const errorStatus = reactive<{
  account: "empty" | "fail" | "";
  password: "empty" | "fail" | "";
}>({
  account: "",
  password: "",
});

const passwordType = ref<boolean>(true);

const togglePasswordType = () => {
  passwordType.value = !passwordType.value;
};

const focusInput = (e: "account" | "password") => {
  errorStatus[e] = "";
};

const submit = async () => {
  if (loginInfo.account === "") {
    errorStatus.account = "empty";
    return;
  }
  if (loginInfo.password === "") {
    errorStatus.password = "empty";
    return;
  }
  loading.value = true;
  await authStore.login(
    loginInfo.account,
    loginInfo.password,
    () => {
      loading.value = false;
    },
    () => {
      errorStatus.account = "fail";
      errorStatus.password = "fail";
      loading.value = false;
    },
  );
  authStore.setLoggedIn(true);
  router.push("/");
};
</script>
<template>
  <div class="login-card">
    <div class="head">
      <img src="" alt="" />
    </div>
    <div class="title">
      <div class="strong">META Analysis</div>
      <div>文獻閱讀與表格填寫系統</div>
    </div>
    <div class="column">
      <label for="account">帳號</label>
      <input
        class="item input-login"
        :class="{ err: errorStatus.account }"
        type="text"
        name="account"
        placeholder="請輸入帳號"
        v-model="loginInfo.account"
        @keydown.enter="submit"
        @focus="focusInput('account')"
      />
      <div class="error-tips" v-if="errorStatus.account">
        {{
          errorStatus.account === "empty"
            ? "未輸入帳號"
            : errorStatus.account === "fail"
              ? "帳號錯誤"
              : ""
        }}
      </div>
    </div>
    <div class="column">
      <label for="password">密碼</label>
      <div
        class="item input-login-icon position-r"
        :class="{ err: errorStatus.password }"
      >
        <input
          class="w-100"
          :type="passwordType ? 'password' : 'text'"
          name="password"
          placeholder="請輸入密碼"
          v-model="loginInfo.password"
          @keydown.enter="submit"
          @focus="focusInput('password')"
        />
        <button class="type-btn" type="button" @click="togglePasswordType">
          <Icon
            :icon="passwordType ? 'tabler:eye-closed' : 'mdi:eye-outline'"
            width="20"
            height="20"
            color="var(--neutral-400)"
          />
        </button>
      </div>
      <div class="error-tips" v-if="errorStatus.password">
        {{
          errorStatus.password === "empty"
            ? "未輸入密碼"
            : errorStatus.password === "fail"
              ? "密碼錯誤"
              : ""
        }}
      </div>
    </div>
    <button
      class="btn-primary"
      :class="{ loading: loading }"
      type="button"
      @click="submit"
      :disabled="loginInfo.account === '' || loginInfo.password === ''"
    >
      <Icon icon="material-symbols:login-rounded" width="20" height="20" />
      <div>{{ loading ? "登入中" : "登入" }}</div>
      <div class="dot-wrapper" v-if="loading">
        <div class="dot">.</div>
        <div class="dot">.</div>
        <div class="dot">.</div>
      </div>
    </button>
  </div>
</template>
<style lang="scss" scoped>
.login-card {
  width: 558px;
  display: flex;
  flex-direction: column;
  row-gap: 10px;
  border-radius: 24px;
  border: 1px solid var(--neutral-200);
  box-sizing: border-box;
  padding: 40px;
  background: var(--neutral-000);
  .head {
    width: 135px;
    height: 135px;
    margin: 0 auto;
    border-radius: 50%;
    background: var(--neutral-200);
  }
  .title {
    display: flex;
    flex-direction: column;
    row-gap: 20px;
    font-size: 16px;
    font-weight: 400;
    text-align: center;
    .strong {
      font-size: 32px;
      font-weight: 700;
    }
  }
  .column {
    display: flex;
    flex-direction: column;
    row-gap: 10px;
    height: 108px;
  }
  .item:focus-within {
    border: 1px solid var(--primary-500);
  }
  .item.err {
    border: 1px solid var(--danger-300);
  }
  .error-tips {
    font-size: 14px;
    color: var(--danger-300);
  }
  .type-btn {
    width: 28px;
    height: 28px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .loading {
    background: var(--primary-600);
    .dot-wrapper {
      display: flex;
      .dot {
        animation: jump 2s infinite;
        @for $i from 1 through 3 {
          &:nth-of-type(#{$i}) {
            animation-delay: $i * 0.1s;
          }
        }
        @keyframes jump {
          0%,
          40% {
            transform: translateY(0px);
          }
          20% {
            transform: translateY(-8px);
          }
        }
      }
    }
  }
}
</style>
