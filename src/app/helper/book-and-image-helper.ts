import { BookModel } from "../models/book-model";

export interface BookAndImageHelper {
    book: BookModel;
    image: string;
    author: string;
    category: string;
}
