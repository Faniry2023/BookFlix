import { UserModel } from "../models/user-model";
import { ConfidentialityHelper } from "./confidentiality-helper";

export interface UserConfidentialityHelper {
    user_helper: UserModel;
    confidentiality_helper: ConfidentialityHelper;
}
