import { Injectable } from "@angular/core";

@Injectable({
    providedIn : 'root'
})


export class UUidServices{
    Uuid() : number {
        return Date.now()
    }
}