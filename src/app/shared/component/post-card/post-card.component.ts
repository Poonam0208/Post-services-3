import { Component, OnInit } from '@angular/core';
import { Ipost } from '../../models/post';
import { PostServices } from '../../services/post.services';
import { MatSnackBarServices } from '../../services/snackBar.services';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {

  postArr : Array<Ipost> = []

  constructor(
    private _postServices: PostServices,
    private _snackBar : MatSnackBarServices,
    private _Dialog : MatDialog
  ) { }

  ngOnInit(): void {

    this._postServices.fetchPost()
       .subscribe({
        next : data =>{
          console.log(data);
          this.postArr = data
        },
        error : err =>{
          console.log(err)
        }
       })

  }

  TrackByPOstId(index : number , post :Ipost){
    return post.id
  }

  onRemovePost(RemoveId : number){
    let config = new MatDialogConfig()
    config.width = "400px"
    config.disableClose = true
    config.data = `Are you Sure ?,You want to Remove Post with Id ${RemoveId}`
    
  let MatRef =  this._Dialog.open(GetConfirmComponent, config)
    MatRef.afterClosed()
    .subscribe(getConfirm =>{
      if(getConfirm){
        this._postServices.RemovePost(RemoveId)
           .subscribe({
            next : data =>{
              console.log(data)
              this._snackBar.OpenSnackBar(data.msg);
            },
            error : err =>{
              console.log(err)
            }
           })
      }
    })
  }

  onEditPost(post : Ipost){
      this._postServices.editPostSub$.next(post)
  }
}
