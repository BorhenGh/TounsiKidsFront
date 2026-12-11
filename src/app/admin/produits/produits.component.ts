import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Produits } from 'src/app/models/Prduits';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { JwtHelperService } from '@auth0/angular-jwt';
import * as alertifyjs from 'alertifyjs';
import { AddEditProduitsComponent } from './add-edit-produits/add-edit-produits.component';
import { ProduitsService } from 'src/app/services/produits.service';
import { PHOTO_CREDITS, PhotoCredit } from 'src/app/demo/photo-credits';
import { environment } from 'src/environments/environment';
@Component({
  selector: 'app-produits',
  templateUrl: './produits.component.html',
  styleUrls: ['./produits.component.scss']
})
export class ProduitsComponent implements OnInit {
  id_user: any;

  constructor(private snackBar: MatSnackBar,private dialog:MatDialog,private router : Router,private http: HttpClient, private jwtHelper: JwtHelperService,private produitservice:ProduitsService) { }
  sideBarOpen = true;
  products: Produits[] | undefined;
  editmode:boolean=false;
  /** Demo build only: credits of the Wikimedia Commons photos, keyed by imageUrl. */
  readonly credits: Record<string, PhotoCredit> = environment.demo ? PHOTO_CREDITS : {};
  get creditedProducts(): Produits[] { return (this.products ?? []).filter((p) => this.credits[p.imageUrl]); }
  sideBarToggler() {
    this.sideBarOpen = !this.sideBarOpen;
  }
  ngOnInit(): void {
    const userData = localStorage.getItem('user');
    if (userData) {
      const user = JSON.parse(userData);
      this.id_user = user.id;
    }
    this.AllProduits();
  }
  AllProduits(){
    this.produitservice.getAllProduits().subscribe(
      data => {
        this.products = data;
      },
      error => {
        console.error('Erreur lors du chargement des products :', error);
      }
    );
  }
    
  add(){
    this.editmode=false;
    this.OpenDialog('1000ms','600ms','')


  }

  update(id:any){
    this.editmode=true;
   this.OpenDialog('1000ms','600ms',id)

   

  }
  OpenDialog(enteranimation:any,exitanimation:any,id:any){
    this.dialog.open(AddEditProduitsComponent,{
         enterAnimationDuration:enteranimation,
         exitAnimationDuration:exitanimation,
         width: '560px',
         maxWidth: '95vw',
         data:{
          id:id,
          editmo:this.editmode,
         } }).afterClosed().subscribe((saved) => { if (saved) this.AllProduits(); })
   
        }



        supprimer(id:any){
    

          alertifyjs.confirm("Supprimer le jouet","Voulez-vous supprimer ce jouet ?",()=>{ this.produitservice.deleteProduits(id).subscribe({
           next: () => { this.showSuccessMessage(); this.AllProduits(); },
           error: () => this.showFailMessage(),
          })
        
          },function(){
        
          })
         
        }
        showSuccessMessage() {
          const config = new MatSnackBarConfig();
          config.duration = 3000; // Duration in milliseconds
          config.horizontalPosition = 'center'; // Set the horizontal position to center
          config.verticalPosition = 'top'; // Set the vertical position to top
        
          this.snackBar.open('Jouet supprimé.', 'Fermer', config);
        }
        
        showFailMessage() {
          
          const config = new MatSnackBarConfig();
          config.duration = 3000; // Duration in milliseconds
          config.horizontalPosition = 'center'; // Set the horizontal position to center
          config.verticalPosition = 'top'; // Set the vertical position to top
        
          this.snackBar.open('La suppression a échoué.', 'Fermer', config);
        }     
  

}
