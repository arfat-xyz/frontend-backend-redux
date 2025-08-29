// Define a type for the slice state
type IUserState = Record<string, string>;

// Define the initial state using that type
const initialState: IUserState = {
  userInfo: JSON.parse(localStorage.getItem("userInfo") || "null"),
};
