import { Injectable } from "@angular/core";
import { Ipost, IRes } from "../models/post";
import { Observable, of, Subject } from "rxjs";

@Injectable({
    providedIn : 'root'
})

export  class PostServices {
        PostArr: Array<Ipost> = [
        {
            "userId": 1,
            "id": 1,
            "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
            "body": "quia et suscipit suscipit recusandae consequuntur expedita et cum reprehenderit molestiae ut ut quas totam nostrum rerum est autem sunt rem eveniet architecto"
        },
        {
            "userId": 1,
            "id": 2,
            "title": "qui est esse",
            "body": "est rerum tempore vitae sequi sint nihil reprehenderit dolor beatae ea dolores neque fugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis"
        },
        {
            "userId": 2,
            "id": 3,
            "title": "ea molestias quasi exercitationem repellat",
            "body": "et iusto sed quo iure voluptatem occaecati omnis eligendi aut ad voluptatem doloribus vel accusantium quis pariatur molestiae porro eius odio"
        },
        {
            "userId": 2,
            "id": 4,
            "title": "eum et est occaecati",
            "body": "ullam et saepe reiciendis voluptatem adipisci sit amet autem assumenda provident rerum culpa quis hic commodi nesciunt rem tenetur doloremque"
        },
        {
            "userId": 3,
            "id": 5,
            "title": "nesciunt quas odio",
            "body": "repudiandae veniam quaerat sunt sed alias aut fugiat sit autem sed est voluptatem omnis possimus esse voluptatibus quis"
        },
        {
            "userId": 2,
            "id": 15,
            "title": "eveniet quod temporibus",
            "body": "reprehenderit quos placeat\nvelit minima officia dolores impedit repudiandae molestiae nam\nvoluptas recusandae quis delectus\nofficiis harum fugiat vitae"
        }
    ]

    editPostSub$ : Subject<Ipost> = new Subject<Ipost>()
 
    fetchPost():Observable<Ipost[]>{
         return of(this.PostArr)
    }


    addPost(post :Ipost): Observable<IRes<Ipost>>{
        this.PostArr.push(post)
        return of({
            msg : `The New Post With Id ${post.id} is added Successfully!!!`,
            data : post
        })
    }

    RemovePost(RemoveId : number):Observable<IRes<Ipost>>{
        let GET_INDEX = this.PostArr.findIndex(p => p.id === RemoveId)
        let RemovePost = this.PostArr.splice(GET_INDEX,1)
       
        return of({
            msg : `The Post with Id ${RemoveId} is Removed Successfulyy!!!`,
            data : RemovePost[0]
        })
    }

    UpdatePost(Updatepost : Ipost): Observable<IRes<Ipost>>{
        let GET_INDEX = this.PostArr.findIndex(p => p.id === Updatepost.id)
        this.PostArr[GET_INDEX]= Updatepost
         
        return of({
            msg : `The Post With ID  ${Updatepost.id} is Updated Successfully !!!`,
            data : Updatepost
        })
    }
}