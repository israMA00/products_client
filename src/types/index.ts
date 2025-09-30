import {z} from "zod";


const DraftProductSchema = z.object({
    name: z.string(),
    price: z.number()
});

const productData = z.object({
    available:z.boolean(),
    id: z.number(),
    name: z.string(),
    price: z.number()
});

const productsData = z.array(productData);


export type Product = z.infer<typeof productData>;


export {
    DraftProductSchema,
    productData,
    productsData,
}

