import { AuthorModel } from "../models/author-model";
import { CategoryModel } from "../models/category-model";
import { BookAndImageHelper } from "./book-and-image-helper";

export interface HomeBookAuthorHelper {
    count: number;
    count_author: number;
    popular_book: BookAndImageHelper[];
    new_book: BookAndImageHelper[];
    author: AuthorModel[];
    category: CategoryModel[];
}
