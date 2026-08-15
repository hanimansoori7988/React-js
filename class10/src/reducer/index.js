import counterReducer from "./add-sub";
import { combineReducers } from "redux";
const rootReducer=combineReducers({
counter: counterReducer
});
export default rootReducer;