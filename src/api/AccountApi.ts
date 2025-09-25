import { LoginBySignResponse, User, UserLoginResponse } from "../models/account";
import { LoginFormValuesType } from "../schemas/Login/Login.schema";
import { RegisterFormEcpValueType, RegisterFormValueType, RegisterFormEcpValueSchemaForRequestType, RegisterFormValueSchemaForRequestType } from "../schemas/Register/Register.schema";
import { instance } from "./BaseApi";

export const Account = {
  // для production режима добавлен префик /api/, кторых обрабатывается nginx
  login: (user: LoginFormValuesType) =>
    instance.post<UserLoginResponse | any>("/identity/api/v1/auth/login", user),
  logout: (creds: {username: string}) =>
    instance.post<any | any>("/identity/api/v1/auth/logout", creds),
  loginBySign: (creds: {cert: string}) =>
    instance.post<LoginBySignResponse>("/identity/api/auth/login-by-sign", creds, {
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
      }
  }),
  register: (user: RegisterFormValueSchemaForRequestType) => {
    const creds = user
    return instance.post<User>("/identity/api/v1/auth/register", creds);
  },
  registerBySign: (user: RegisterFormEcpValueSchemaForRequestType) => {
    const creds = user
    return instance.post<User>("/identity/api/auth/register", creds);
  },
  updateUser: (user: any) => {
    const creds = user
    return instance.post<User>("/identity/api/auth/update", creds);
  },
  registerByAdmin: (user: any) => {
    const creds = user
    return instance.post<User>("/identity/api/auth/register-by-admin", creds);
  },
  changePassword: (creds: {username: string, passwordOld: string, passwordNew: string}) => {
    return instance.post<User>("/identity/api/auth/change-password", creds);
  },
  confirmMail: (userId: string | number, code: string | number) => instance.get<User>(`/api/auth/confirm-mail?userId=${userId}&code=${code}`),
  confirmResetPassword: (creds: {id: string | number, resetCode: string | number, newPassword: string | number}) => {
    return instance.post<User>("/identity/api/auth/confirm-reset", creds);
  },
  current: () => instance.get<User>("/api/account/current"),
  refreshToken: () => instance.post<User>("/identity/api/v1/auth/refreshToken", {}),
};
