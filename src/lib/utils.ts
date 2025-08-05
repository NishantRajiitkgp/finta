import {type ClassValue, clsx} from "clsx";
import {twMerge} from "tailwind-merge";

//make sure you have installed this clsx and tailwind-merge 
//use npm i clsx tailwind-merge

export function cn(...inputs:ClassValue[]){
    return twMerge(clsx(inputs));
}