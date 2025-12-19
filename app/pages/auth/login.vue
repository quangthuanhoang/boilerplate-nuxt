<script setup>
import {message} from "ant-design-vue";
import { IconChevronCompactUp, IconChevronCompactDown } from "@tabler/icons-vue";

const { deviceInfos } = useDeviceInfo()

definePageMeta({
  layout: "blank",
  middleware: ['guest']
});

const slideStateUp = ref(false);
const toggleSlide = () => {
  slideStateUp.value = !slideStateUp.value;
}
const bgImages = [
    '/images/login-bg-1.png',
    '/images/login-bg-2.jpg',
    '/images/login-bg-3.jpg',
]
const imgIdx = Math.floor(Math.random() * bgImages.length)
const bgImage = computed(() => bgImages[imgIdx]);
const route = useRoute();
const { getItems } = useAppClient();
const listApplication = ref([]);
const loadingListApplication = ref(false);
const getListApplication = async () => {
  loadingListApplication.value = true;
  try {
    const items = await getItems();
    if (items) {
      listApplication.value = items;
    }
  } catch (error) {
    message.error(error?.response?.data?.message);
    listApplication.value = [];
  } finally {
    loadingListApplication.value = false;
  }
};
await getListApplication();

const formState = reactive({
  username: route.query?.u ?? '',
  password: "",
  deviceUuid: "",
  deviceType: "",
  socketId: "",
  isSecure: false,
  authenMethod: 1,
  transactionId: null,
  clientId: route.query?.clientId || (listApplication.value[0]?.code || ""),
  redirect: route.query?.redirect || "",
  otp: "",
});
const selectedApplication = computed(() => listApplication.value.find((app) => app.code === formState.clientId));
const showError = ref(false);
const currentTimeLeft = ref(0);
const loadingSendOtp = ref(false);

let otpTimer = null;

const handleResendOtp = async () => {
  if (currentTimeLeft.value || loadingSendOtp.value) return;

  loadingSendOtp.value = true;

  try {
    if (otpTimer) {
      clearInterval(otpTimer);
    }

    currentTimeLeft.value = 60;
    otpTimer = setInterval(() => {
      if (currentTimeLeft.value > 0) {
        currentTimeLeft.value--;
      } else {
        clearInterval(otpTimer);
        otpTimer = null;
      }
    }, 1000);
  } catch (err) {
    console.error(err);
  } finally {
    loadingSendOtp.value = false;
  }
};

const handleSubmit = async () => {
  try {

    formState.deviceUuid = "deviceUuid";
    formState.deviceType = "1";
    formState.socketId = "socketId";
    formState.isSecure = false;

    const { deviceName, deviceInfo, deviceId } = deviceInfos.value;
    const paramsLogin = {
      ...formState,
      deviceName,
      deviceId,
      deviceInfo,
    };

    const {data} = await useOaFetch('/api/login', {
      method: "POST",
      body: paramsLogin,
    });
    console.log(data)
    if (data.value) {
      // refresh session phia client
      const { fetch } = useUserSession()
      await fetch()
      message.success("Đăng nhập thành công!");
      navigateTo('/')
    }
  } catch (error) {
    console.log("Error2:",error);
    message.error(error?.response?._data?.message || error.message);
  }
};

onBeforeUnmount(() => {
  if (otpTimer) {
    clearInterval(otpTimer);
  }
});

const pageTitle = computed(() => `Đăng nhập ${(selectedApplication.value?.name ?? '').toLowerCase()} | Tasco One Auto`)
useSeoMeta({
  title: pageTitle
});
</script>
<template>
  <client-only>
    <div class="box-wrapper">
      <div class="box-toggle text-primary" @click="toggleSlide">
        <IconChevronCompactUp v-if="!slideStateUp" size="50"/>
        <IconChevronCompactDown v-else  size="50"/>
      </div>
      <div class="slide-panel" :class="[slideStateUp ? 'slide-up' : 'slide-down']">
        <div class="login-page">
          <div class="login-box">
            <div class="login-card">
              <div class="logo-section">
                <img src="/logo-dark.png" alt="TASCO" class="logo" >
                <h2 class="text-center font-sans text-2xl text-white">Đăng nhập</h2>
              </div>
              <a-form
                  :model="formState"
                  name="normal_login"
                  class="login-form"
                  layout="vertical"
                  @finish="handleSubmit"
              >
                <a-form-item
                    name="clientId"
                    :rules="[{ required: true, message: 'Yêu cầu nhập đúng thông tin' }]"
                >
                  <template #label>
                    <span class="">Chọn ứng dụng </span>
                  </template>
                  <a-select
                      v-model:value="formState.clientId"
                      placeholder="Chọn ứng dụng"
                      size="large"
                      :loading="loadingListApplication"
                  >
                    <a-select-option
                        v-for="item in listApplication"
                        :key="item.id"
                        class="select-application"
                        :disabled="!item.code"
                        :value="item.code"
                    >
                      <span
                          :class="['font-semibold', { 'text-primary': item.code }]"
                          :title="item.name"
                      >
                        {{ item.name }}</span
                      >
                    </a-select-option>
                  </a-select>
                </a-form-item>

                <a-form-item
                    name="username"
                    :rules="[{ required: true, message: 'Tên đăng nhập là bắt buộc' }]"
                >
                  <template #label>
                    <span class="opacity-900"> Tên đăng nhập </span>
                  </template>
                  <a-input v-model:value="formState.username" placeholder="" size="large" />
                </a-form-item>

                <a-form-item
                    name="password"
                    :rules="[{ required: true, message: 'Mật khẩu là bắt buộc' }]"
                >
                  <template #label>
                    <span class="opacity-900"> Mật khẩu </span>
                  </template>
                  <a-input-password
                      v-model:value="formState.password"
                      placeholder=""
                      size="large"
                  />
                  <div v-if="showError" class="error-message">Mật khẩu là bắt buộc</div>
                </a-form-item>

                <a-form-item
                    name="authenMethod"
                    :rules="[{ required: true, message: 'Vui lòng chọn phương thức!' }]"
                >
                  <template #label>
                    <span class="text-"> Phương thức xác thực </span>
                  </template>
                  <a-select
                      v-model:value="formState.authenMethod"
                      placeholder="Chọn phương thức"
                      size="large"
                  >
                    <a-select-option class="select-application" :value="1"
                    >Google Authentication</a-select-option
                    >
                    <a-select-option class="select-application" :value="2"
                    >OTP Telegram</a-select-option
                    >
                  </a-select>
                </a-form-item>

                <a-form-item name="otp" :rules="{required: true, message: 'Vui lòng nhập mã OTP!'}">
                  <template #label>
                    <span class="text-gray">Mã bảo mật (OTP)</span>
                  </template>

                  <div class="otp-wrapper">
                    <a-input v-model:value="formState.otp" size="large" class="otp-input">
                      <template v-if="formState.authenMethod === 2" #addonAfter>
                        <a-button
                            type="text"
                            :loading="loadingSendOtp"
                            :disabled="!!currentTimeLeft || loadingSendOtp"
                            class="send-otp-btn"
                            @click="handleResendOtp"
                        >
                          <template v-if="!currentTimeLeft && !loadingSendOtp"> Gửi OTP </template>
                          <template v-else-if="currentTimeLeft">
                            {{ currentTimeLeft.toString().padStart(2, "0") }}s
                          </template>
                          <template v-else> Đang gửi... </template>
                        </a-button>
                      </template>
                    </a-input>
                  </div>
                </a-form-item>

                <a-form-item>
                  <a-button
                      type="primary"
                      html-type="submit"
                      size="large"
                      block
                      class="login-button"
                  >
                    Đăng nhập
                  </a-button>
                </a-form-item>
              </a-form>
            </div>
          </div>
          <div class="right-box">
            <div>
              <div class="architecture-header">
                <h1 class="architecture-title">KIẾN TRÚC ỨNG DỤNG & NỀN TẢNG CÔNG NGHỆ</h1>
                <ul class="architecture-principles">
                  <li class="principle-badge">Microservice - Cloud Native</li>
                  <li class="principle-badge">Tuân thủ các tiêu chuẩn an toàn thông tin</li>
                </ul>
              </div>
              <div class="feature-box">
                <div class="architecture-modules">
                  <!-- Hàng 1: 2 cards -->
                  <div class="feature-row">
                    <div class="feature">
                      <h3 class="feature-title">TỔ CHỨC & KÊNH BÁN</h3>
                      <p class="feature-subtitle">ORGANIZATION & CHANNEL MANAGEMENT</p>
                      <ul class="feature-items">
                        <li>Quản lý tổ chức</li>
                        <li>Quản lý kênh bán</li>
                      </ul>
                    </div>

                    <div class="feature">
                      <h3 class="feature-title">SẢN PHẨM, CHƯƠNG TRÌNH VÀ TIẾP THỊ</h3>
                      <p class="feature-subtitle">PRODUCT, OFFER & MARKET</p>
                      <ul class="feature-items">
                        <li>Quản lý sản phẩm, giá bán và chương trình khuyến mãi</li>
                        <li>Web thương mại điện tử: Chợ xe (mới | cũ | phụ tùng) & Dịch vụ</li>
                        <li>Tích hợp: VETC DIGITAL MARKET</li>
                      </ul>
                    </div>
                  </div>

                  <!-- Hàng 2: 2 cards -->
                  <div class="feature-row">
                    <div class="feature">
                      <h3 class="feature-title">BÁO CÁO QUẢN TRỊ, CHỈ TIÊU BÁN HÀNG VÀ DỊCH VỤ</h3>
                      <p class="feature-subtitle">MANAGEMENT DASHBOARD, AUTO SALES & CAR SERVICE PERFORMANCE</p>
                      <ul class="feature-items">
                        <li>Dashboard và báo cáo quản trị theo phân cấp (HO, Showroom, Xưởng)</li>
                        <li>Quản lý chỉ tiêu bán hàng và dịch vụ, Lương hiệu quả</li>
                        <li>Tích hợp: TASCO HROD | TASCO ACADEMY</li>
                      </ul>
                    </div>

                    <div class="feature">
                      <h3 class="feature-title">QUẢN LÝ BÁN HÀNG</h3>
                      <p class="feature-subtitle">SALES MANAGEMENT FOR AUTO SALES & CAR SERVICE</p>
                      <ul class="feature-items">
                        <li>Bán xe mới: Lead → Test Drive → Booking → Order → Handover</li>
                        <li>Xưởng dịch vụ: Appointment → Inspection → M/R → Invoice</li>
                        <li>Tích hợp: VETC DIGITAL MARKET | VETC CUSTOMER ENGAGEMENT</li>
                      </ul>
                    </div>
                  </div>

                  <!-- Hàng 3: 3 cards -->
                  <div class="feature-row">
                    <div class="feature">
                      <h3 class="feature-title">QUẢN LÝ CÔNG VIỆC KỸ THUẬT TẠI XƯỞNG DỊCH VỤ</h3>
                      <p class="feature-subtitle">SERVICE WORKSHOP MANAGEMENT</p>
                      <ul class="feature-items">
                        <li>Quản lý quy trình kỹ thuật và công việc bảo dưỡng, sửa chữa</li>
                        <li>Tích hợp: Quản lý bán hàng | Kho & chuỗi cung ứng</li>
                      </ul>
                    </div>

                    <div class="feature">
                      <h3 class="feature-title">QUẢN LÝ ĐỐI TÁC XƯỞNG DỊCH VỤ</h3>
                      <p class="feature-subtitle">SERVICE PARTNER MANAGEMENT</p>
                      <ul class="feature-items">
                        <li>Quản lý đối tác: Cứu hộ | Hỗ trợ kỹ thuật | Rửa xe | Chăm sóc xe</li>
                        <li>Tích hợp: Thu phí tự động | VETC SERVICE</li>
                      </ul>
                    </div>

                    <div class="feature">
                      <h3 class="feature-title">DỊCH VỤ CHO THUÊ XE VÀ PHƯƠNG TIỆN VẬN CHUYỂN</h3>
                      <p class="feature-subtitle">VEHICLE RENTAL & TRANSPORTATION SERVICE MANAGEMENT</p>
                      <ul class="feature-items">
                        <li>Quản lý bán hàng B2B & B2C, thông tin khách hàng</li>
                        <li>Quản lý xe và giám sát hành trình (thuê, demo, cứu hộ)</li>
                      </ul>
                    </div>
                  </div>

                  <!-- Hàng 4: 3 cards -->
                  <div class="feature-row">
                    <div class="feature">
                      <h3 class="feature-title">QUẢN LÝ QUAN HỆ KHÁCH HÀNG</h3>
                      <p class="feature-subtitle">CUSTOMER RELATIONSHIP MANAGEMENT</p>
                      <ul class="feature-items">
                        <li>Quản lý thông tin, tương tác và chương trình chăm sóc khách hàng</li>
                        <li>Ứng dụng mobile: Thông tin xe | Đặt lịch | Ưu đãi</li>
                        <li>Tích hợp: VETC Customer Engagement | OEM System</li>
                      </ul>
                    </div>

                    <div class="feature">
                      <h3 class="feature-title">QUẢN LÝ KHO VÀ CHUỖI CUNG ỨNG</h3>
                      <p class="feature-subtitle">INVENTORY & SUPPLY CHAIN MANAGEMENT</p>
                      <ul class="feature-items">
                        <li>Quản lý sản phẩm, giá (nhập khẩu, mua, bán phân phối)</li>
                        <li>Nhập khẩu, mua hàng và quản lý kho (tồn kho, điều chuyển)</li>
                      </ul>
                    </div>

                    <div class="feature">
                      <h3 class="feature-title">QUẢN LÝ KẾ TOÁN CHO SHOWROOM VÀ XƯỞNG DỊCH VỤ</h3>
                      <p class="feature-subtitle">ACCOUNTING MANAGEMENT FOR SHOWROOM & SERVICE WORKSHOP</p>
                      <ul class="feature-items">
                        <li>Quản lý kế toán Showroom & Xưởng dịch vụ</li>
                        <li>Hóa đơn, chứng từ và báo cáo tài chính</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="box-bg" :style="{'background-image': 'url('+bgImage+')'}"/>
    </div>
  </client-only>
</template>

<style>
@reference '../../assets/css/main.css';
.box-wrapper {
  @apply relative h-screen;
}
.box-bg {
  @apply absolute top-0 left-0 w-full h-full;
  background-repeat: no-repeat;
  background-position: center center;
  background-size: cover;
}
.login-page {
  @apply flex h-screen px-4;
}
.login-box {
  @apply w-1/4 flex justify-center items-center p-4;
}
.login-card {
  width: 100%;
  background: linear-gradient(
      0deg,
      #ffffff 0%,
      #e2e8f2 30%,
      #a6b5d6 56%,
      #203368 95%,
      #203368 100%
  );
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}
.right-box {
  @apply flex items-center justify-center;
}
.architecture-header {
  @apply p-4 text-right rounded-md mb-4 text-white;
  background: linear-gradient(
      to right,
      transparent 0%,
      #e2e8f2 30%,
      #90a3ca 56%,
      #203368 75%,
      #203368 100%
  );
}
.architecture-principles {
  @apply list-inside mb-0;
}
.feature-box {
  @apply w-full flex items-center justify-center;
}
.feature-row {
  @apply flex gap-4 justify-between mb-4;
}
.feature {
  @apply border p-4 w-full rounded-md shadow-2xl;
  background: #EBF1F4;
  border-color: #EBF1F4;
}
.feature-title {
  @apply text-sm font-semibold uppercase text-primary mb-0;
}
.feature-subtitle {
  @apply text-[10px] font-semibold uppercase mb-2;
  color: #0EA5E9;
}
.feature-items {
  @apply list-disc pl-4 leading-5 mb-0 text-xs;
  color: #0E1525;
}
.box-toggle {
  @apply absolute top-0 left-0 w-full h-[70px] text-center z-50 flex justify-center items-center;
}
.box-toggle .tabler-icon {
  @apply hidden cursor-pointer;
}
.box-toggle:hover .tabler-icon {
  @apply block;
}
.slide-panel {
  @apply absolute -top-full left-0 w-full h-full z-40 bg-transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: -apple-system, BlinkMacSystemFont, sans-serif;
}
.slide-up {
  @apply: -top-full;
  animation: slideUp 0.6s ease-out forwards;
}

@keyframes slideUp {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

.slide-down {
  @apply top-0;
  animation: slideDown 0.6s ease-out forwards;
}

@keyframes slideDown {
  from {
    transform: translateY(-100%);
  }
  to {
    transform: translateY(0);
  }
}
</style>
