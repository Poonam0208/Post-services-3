import { NgFor } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { PostServices } from '../../services/post.services';
import { UUidServices } from '../../services/uuid.services';
import { MatSnackBarServices } from '../../services/snackBar.services';
import { Ipost } from '../../models/post';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {

  isInEditMode : boolean = false
  @ViewChild('PostForm') PostForm !:NgForm
  editPost !: Ipost
  constructor(
    private _postServices : PostServices,
    private _uuid : UUidServices,
    private _snackBar : MatSnackBarServices
  ) { }

  ngOnInit(): void {
    this.PatchPost()
  }

  onPostSubmit(){
     if(this.PostForm.valid){
      let NEW_POST : Ipost = {
        ...this.PostForm.value,
        id : this._uuid.Uuid()
      }
      console.log(NEW_POST)
      this._postServices.addPost(NEW_POST)
        .subscribe({
          next : data =>{
            console.log(data)
            this._snackBar.OpenSnackBar(data.msg)
            this.PostForm.reset()
          },
          error:err =>{
            console.log(err)
          }
        })
     }
  }

  PatchPost(){
    this._postServices.editPostSub$.subscribe({
      next : data =>{
        console.log(data);
        this.editPost = data;
        this.isInEditMode = true
        this.PostForm.form.patchValue(data)
      },
      error : err =>{
        console.log(err)
      }
    })
  }

  onPostUpdate(){
    if(this.PostForm.valid){
      let UPDATE_POST : Ipost ={
         ...this.PostForm.value,
         id : this.editPost.id
      }
      console.log(UPDATE_POST)
      this._postServices.UpdatePost(UPDATE_POST)
        .subscribe({
          next : data =>{
            console.log(data);
            this._snackBar.OpenSnackBar(data.msg);
            this.isInEditMode= false;
            this.PostForm.reset();
          },
          error : err =>{
            console.log(err)
          }
        })
    }
  }
}
