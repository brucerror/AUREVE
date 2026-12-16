export type AuthProviderType = "google_demo" | "email";

export type DeliveryZoneCode = "klang_valley" | "peninsular" | "east_malaysia";

export interface CustomerProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: "female" | "male" | "prefer_not_to_say";
  defaultGiftSignOff?: string;
  newsletterOptIn?: boolean;
  provider: AuthProviderType;
  avatarInitials: string;
  createdAt: string;
}

export interface SavedAddress {
  id: string;
  userId: string;
  label: string;
  recipientName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postcode: string;
  isDefault: boolean;
}

export interface AuthSession {
  token: string;
  userId: string;
  createdAt: string;
}
