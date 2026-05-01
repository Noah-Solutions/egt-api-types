import type {
  LoginRequest,
  LoginResponse,
  RefreshResponse,
  SignupRequest,
  SignupResponse,
  MeResponse,
} from "./schemas/auth";
import type {
  CustomerListResponse,
  CustomerWithAccounts,
  CreateCustomerRequest,
  UpdateCustomerRequest,
} from "./schemas/customers";
import type {
  Account,
  CreateAccountRequest,
  UpdateAccountRequest,
  UpsertMembershipRequest,
  Membership,
  BenefitsResponse,
} from "./schemas/accounts";
import type {
  ServiceRequest,
  ServiceRequestQueueItem,
  CreateServiceRequest,
  UpdateServiceRequest,
  CoverageSuggestion,
} from "./schemas/service-requests";
import type {
  Job,
  UpdateJobRequest,
  Comment,
  CreateCommentRequest,
} from "./schemas/jobs";
import type {
  ServicePlan,
  UpsertServicePlanRequest,
  CatalogItem,
  UpsertCatalogItemRequest,
  CommunicationTemplate,
  UpsertCommunicationTemplateRequest,
  CoverageRule,
  UpsertCoverageRuleRequest,
  AdminUser,
  CreateAdminUserRequest,
  UpdateAdminUserRequest,
  TechSchedule,
  UpsertTechScheduleRequest,
  TimeOff,
  CreateTimeOffRequest,
} from "./schemas/admin";
import type { BillingQueueResponse } from "./schemas/billing";
import type { ScheduleResponse } from "./schemas/schedule";
import type { TechnicianListResponse } from "./schemas/technicians";
import type {
  MyAccountsResponse,
  MyRequestsResponse,
  MyProfileResponse,
  UpdateMyProfileRequest,
} from "./schemas/my";

export type ApiClientOptions = {
  baseUrl: string;
  getAccessToken?: () => string | null;
  onUnauthorized?: () => Promise<string | null>;
  fetchImpl?: typeof fetch;
};

export type ApiResult<T> = { data: T; error: null } | { data: null; error: string };

async function parseError(res: Response): Promise<string> {
  const body = (await res.json().catch(() => null)) as { error?: string } | null;
  return body?.error || `Request failed (${res.status})`;
}

export function createApiClient(opts: ApiClientOptions) {
  const fetchImpl = opts.fetchImpl ?? fetch;

  async function request<T>(path: string, init: RequestInit = {}): Promise<ApiResult<T>> {
    const url = `${opts.baseUrl}${path}`;
    const headers = new Headers(init.headers);
    if (init.body && !headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }
    const token = opts.getAccessToken?.();
    if (token) headers.set("Authorization", `Bearer ${token}`);

    let res: Response;
    try {
      res = await fetchImpl(url, { ...init, headers, credentials: "include" });
    } catch {
      return { data: null, error: "Network error — please check your connection" };
    }

    if (res.status === 401 && opts.onUnauthorized) {
      const newToken = await opts.onUnauthorized();
      if (newToken) {
        headers.set("Authorization", `Bearer ${newToken}`);
        try {
          res = await fetchImpl(url, { ...init, headers, credentials: "include" });
        } catch {
          return { data: null, error: "Network error — please check your connection" };
        }
      }
    }

    if (!res.ok) return { data: null, error: await parseError(res) };
    if (res.status === 204) return { data: null as unknown as T, error: null };
    const data = (await res.json()) as T;
    return { data, error: null };
  }

  function json<B>(body: B): RequestInit {
    return { body: JSON.stringify(body) };
  }

  return {
    request,

    auth: {
      login: (body: LoginRequest) =>
        request<LoginResponse>("/api/auth/login", { method: "POST", ...json(body) }),
      refresh: () => request<RefreshResponse>("/api/auth/refresh", { method: "POST" }),
      logout: () => request<{ message: string }>("/api/auth/logout", { method: "POST" }),
      me: () => request<MeResponse>("/api/auth/me"),
      signup: (body: SignupRequest) =>
        request<SignupResponse>("/api/auth/signup", { method: "POST", ...json(body) }),
    },

    customers: {
      list: (search?: string) =>
        request<CustomerListResponse>(
          search ? `/api/customers?search=${encodeURIComponent(search)}` : "/api/customers"
        ),
      get: (id: string) => request<CustomerWithAccounts>(`/api/customers/${id}`),
      create: (body: CreateCustomerRequest) =>
        request<CustomerWithAccounts>("/api/customers", { method: "POST", ...json(body) }),
      update: (id: string, body: UpdateCustomerRequest) =>
        request<CustomerWithAccounts>(`/api/customers/${id}`, { method: "PATCH", ...json(body) }),
      delete: (id: string) => request<void>(`/api/customers/${id}`, { method: "DELETE" }),
      accounts: (id: string) => request<Account[]>(`/api/customers/${id}/accounts`),
    },

    accounts: {
      list: () => request<Account[]>("/api/accounts"),
      get: (id: string) => request<Account>(`/api/accounts/${id}`),
      create: (body: CreateAccountRequest) =>
        request<Account>("/api/accounts", { method: "POST", ...json(body) }),
      update: (id: string, body: UpdateAccountRequest) =>
        request<Account>(`/api/accounts/${id}`, { method: "PATCH", ...json(body) }),
      delete: (id: string) => request<void>(`/api/accounts/${id}`, { method: "DELETE" }),
      upsertMembership: (id: string, body: UpsertMembershipRequest) =>
        request<Membership>(`/api/accounts/${id}/membership`, { method: "PUT", ...json(body) }),
      benefits: (id: string) => request<BenefitsResponse>(`/api/accounts/${id}/benefits`),
    },

    serviceRequests: {
      list: (params?: { status?: string; urgency?: string }) => {
        const qs = new URLSearchParams();
        if (params?.status) qs.set("status", params.status);
        if (params?.urgency) qs.set("urgency", params.urgency);
        const suffix = qs.toString() ? `?${qs}` : "";
        return request<ServiceRequestQueueItem[]>(`/api/service-requests${suffix}`);
      },
      get: (id: string) => request<ServiceRequestQueueItem>(`/api/service-requests/${id}`),
      create: (body: CreateServiceRequest) =>
        request<ServiceRequest>("/api/service-requests", { method: "POST", ...json(body) }),
      update: (id: string, body: UpdateServiceRequest) =>
        request<ServiceRequestQueueItem>(`/api/service-requests/${id}`, { method: "PATCH", ...json(body) }),
      coverageSuggestion: (id: string) =>
        request<CoverageSuggestion>(`/api/service-requests/${id}/coverage-suggestion`),
    },

    jobs: {
      list: () => request<Job[]>("/api/jobs"),
      get: (id: string) => request<Job>(`/api/jobs/${id}`),
      update: (id: string, body: UpdateJobRequest) =>
        request<Job>(`/api/jobs/${id}`, { method: "PATCH", ...json(body) }),
      comments: (id: string) => request<Comment[]>(`/api/jobs/${id}/comments`),
      addComment: (id: string, body: CreateCommentRequest) =>
        request<Comment>(`/api/jobs/${id}/comments`, { method: "POST", ...json(body) }),
    },

    billing: {
      queue: () => request<BillingQueueResponse>("/api/billing"),
    },

    schedule: {
      list: (params?: { from?: string; to?: string; technicianId?: string }) => {
        const qs = new URLSearchParams();
        if (params?.from) qs.set("from", params.from);
        if (params?.to) qs.set("to", params.to);
        if (params?.technicianId) qs.set("technicianId", params.technicianId);
        const suffix = qs.toString() ? `?${qs}` : "";
        return request<ScheduleResponse>(`/api/schedule${suffix}`);
      },
    },

    technicians: {
      list: () => request<TechnicianListResponse>("/api/technicians"),
    },

    my: {
      accounts: () => request<MyAccountsResponse>("/api/my/accounts"),
      requests: () => request<MyRequestsResponse>("/api/my/requests"),
      requestDetail: (id: string) => request<ServiceRequest>(`/api/my/requests/${id}`),
      profile: () => request<MyProfileResponse>("/api/my/profile"),
      updateProfile: (body: UpdateMyProfileRequest) =>
        request<MyProfileResponse>("/api/my/profile", { method: "PATCH", ...json(body) }),
    },

    admin: {
      servicePlans: {
        list: () => request<ServicePlan[]>("/api/admin/service-plans"),
        upsert: (body: UpsertServicePlanRequest) =>
          request<ServicePlan>("/api/admin/service-plans", { method: "POST", ...json(body) }),
        update: (id: string, body: UpsertServicePlanRequest) =>
          request<ServicePlan>(`/api/admin/service-plans/${id}`, { method: "PATCH", ...json(body) }),
        delete: (id: string) =>
          request<void>(`/api/admin/service-plans/${id}`, { method: "DELETE" }),
      },
      catalog: {
        list: () => request<CatalogItem[]>("/api/admin/catalog"),
        create: (body: UpsertCatalogItemRequest) =>
          request<CatalogItem>("/api/admin/catalog", { method: "POST", ...json(body) }),
        update: (id: string, body: UpsertCatalogItemRequest) =>
          request<CatalogItem>(`/api/admin/catalog/${id}`, { method: "PATCH", ...json(body) }),
        delete: (id: string) => request<void>(`/api/admin/catalog/${id}`, { method: "DELETE" }),
      },
      templates: {
        list: () => request<CommunicationTemplate[]>("/api/admin/templates"),
        create: (body: UpsertCommunicationTemplateRequest) =>
          request<CommunicationTemplate>("/api/admin/templates", { method: "POST", ...json(body) }),
        update: (id: string, body: UpsertCommunicationTemplateRequest) =>
          request<CommunicationTemplate>(`/api/admin/templates/${id}`, {
            method: "PATCH",
            ...json(body),
          }),
        delete: (id: string) => request<void>(`/api/admin/templates/${id}`, { method: "DELETE" }),
      },
      coverageRules: {
        list: () => request<CoverageRule[]>("/api/admin/coverage-rules"),
        create: (body: UpsertCoverageRuleRequest) =>
          request<CoverageRule>("/api/admin/coverage-rules", { method: "POST", ...json(body) }),
        update: (id: string, body: UpsertCoverageRuleRequest) =>
          request<CoverageRule>(`/api/admin/coverage-rules/${id}`, {
            method: "PATCH",
            ...json(body),
          }),
        delete: (id: string) =>
          request<void>(`/api/admin/coverage-rules/${id}`, { method: "DELETE" }),
      },
      users: {
        list: () => request<AdminUser[]>("/api/admin/users"),
        create: (body: CreateAdminUserRequest) =>
          request<AdminUser>("/api/admin/users", { method: "POST", ...json(body) }),
        update: (id: string, body: UpdateAdminUserRequest) =>
          request<AdminUser>(`/api/admin/users/${id}`, { method: "PATCH", ...json(body) }),
        delete: (id: string) => request<void>(`/api/admin/users/${id}`, { method: "DELETE" }),
      },
      techSchedules: {
        get: (userId: string) => request<TechSchedule[]>(`/api/admin/tech-schedules/${userId}`),
        upsert: (userId: string, body: UpsertTechScheduleRequest) =>
          request<TechSchedule[]>(`/api/admin/tech-schedules/${userId}`, {
            method: "PUT",
            ...json(body),
          }),
      },
      timeOff: {
        list: (userId?: string) =>
          request<TimeOff[]>(
            userId ? `/api/admin/time-off?userId=${userId}` : "/api/admin/time-off"
          ),
        create: (body: CreateTimeOffRequest) =>
          request<TimeOff>("/api/admin/time-off", { method: "POST", ...json(body) }),
        delete: (id: string) => request<void>(`/api/admin/time-off/${id}`, { method: "DELETE" }),
      },
      reseed: () =>
        request<{ message: string }>("/api/admin/reseed", { method: "POST" }),
    },
  };
}

export type ApiClient = ReturnType<typeof createApiClient>;
