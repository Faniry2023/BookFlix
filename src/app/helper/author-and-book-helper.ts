import { AuthorModel } from "../models/author-model";

export interface AuthorAndBookHelper {
    author: AuthorModel;
    count: number;
}
