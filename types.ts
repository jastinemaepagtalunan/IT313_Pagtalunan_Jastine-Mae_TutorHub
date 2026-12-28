
export type RootStackParamList = {
  Auth: undefined;
  MainTabs: undefined;
  SessionDetails: { sessionId: number };
  BookSession: { sessionId: number };
};

export type TabParamList = {
  Sessions: undefined;
  MyBookings: undefined;
  Profile: undefined;
};
