import { BookModel } from "../models/book-model";
import { CategoryModel } from "../models/category-model";
import { TypeModel } from "../models/type-model";
import { BookAndImageHelper } from "./book-and-image-helper";

export interface ListeBookHelper {
    page: number;
    count: number;
    step: number;
    books: BookAndImageHelper[];
}
