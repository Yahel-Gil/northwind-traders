import axios from "axios";
import { ProductModel } from "../Models/ProductModel";
import { appConfig } from "../Utils/AppConfig";
import { store } from "../Redux/Store";
import { productSlice } from "../Redux/ProductSlice";
import { Prompt } from "../Models/Prompt";
import { gptService } from "./GptService";


class ProductService {

    // Get all products from backend
	public async getAllProducts(): Promise<ProductModel[]> {

        //if we have products in global state - return those products:
        if(store.getState().products.length > 0) {
            return store.getState().products;
        }

        //Get products from backend:
        const response = await axios.get<ProductModel[]>(appConfig.productsUrl);

        // Extracts products:
        const products = response.data;

        //Same - create action:
        const action = productSlice.actions.initProducts(products);

        //send action to the correct reducer:
        store.dispatch(action);

        // Return products:
        return products;
    }

    public async getOneProduct(id: number): Promise<ProductModel> {

        //if product already exist in global state - return it
        const product = store.getState().products.find(p => p.id === id);
        if(product) {
            return product;
        }

        const response = await axios.get<ProductModel>(appConfig.productsUrl + id);
        const dbProduct = response.data
        return dbProduct;
    }

    // delete product from backend
    public async deleteProduct(id: number): Promise<void> {

        await axios.delete(appConfig.productsUrl + id);

        const action = productSlice.actions.deleteProduct(id);
         store.dispatch(action);


    }

    //Add product:
    public async addProduct(product: ProductModel): Promise<void> {

        // convert product to formData so it can send also image:
        const myFormData = new FormData();
        myFormData.append("name", product.name!);
        myFormData.append("price", product.price?.toString()!);
        myFormData.append("stock", product.stock?.toString()!);
        myFormData.append("image", product.image!);

        //Send product to backend:
        const response = await axios.post<ProductModel>(appConfig.productsUrl, myFormData);
        const dbProduct = response.data;
       
        //Send dbProduct to global state only if global state contains products:
        if(store.getState().products.length > 0){
        const action = productSlice.actions.addProduct(dbProduct); // { type: "product-slice/addProduct", payload}
        store.dispatch(action);
        }
    }


    // Update product:
    public async updateProduct(product: ProductModel): Promise<void> {

        // convert product to formData so it can send also image:
        const myFormData = new FormData();
        myFormData.append("name", product.name!);
        myFormData.append("price", product.price?.toString()!);
        myFormData.append("stock", product.stock?.toString()!);
        myFormData.append("image", product.image!);

        const response = await axios.put<ProductModel>(appConfig.productsUrl + product.id, myFormData);
        const dbProduct = response.data;

       const action = productSlice.actions.updateProduct(dbProduct);
       store.dispatch(action);

    }

    //get top 3 products:
    public async getTop3(): Promise<ProductModel[]> {

        // const token = localStorage.getItem("token")
        // const options: AxiosRequestConfig = {
        //     headers: {
        //         Authorization: "Bearer " + token
        //     }
        // };
        
        
        //get top 3 products:
        const response = await axios.get<ProductModel[]>(appConfig.productsUrl + "top-three" /*, options*/);

        const products = response.data;

        return products;
    }


     //get out of stock products:
    public async getOutOfStock(): Promise<ProductModel[]> {

        //get out of stock products:
        const response = await axios.get<ProductModel[]>(appConfig.productsUrl + "out-of-stock");

        const products = response.data;

        return products;
    }

    public async getAiReview(productName: string): Promise<string> {
        const prompt = new Prompt();

        //GPT Personality:
        prompt.systemContent = "You are an expert in Northwind Traders products.";

        //Our command:
        prompt.userContent = `
        write about 200 words review for the Northwind Traders product: "${productName}".
        Return back an HTML divided into paragraphs containing the review.
        Emphasize important words with <Strong> tags.
        `

        //Get and return review:
        let review = await gptService.getCompletion(prompt);

        review = review.replace("```html", "").replace("```", "");

        return review;
    }

}

export const productService = new ProductService();
