import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ProduitsService } from 'src/app/services/produits.service';

@Component({
  selector: 'app-add-edit-produits',
  templateUrl: './add-edit-produits.component.html',
  styleUrls: ['./add-edit-produits.component.scss']
})
export class AddEditProduitsComponent implements OnInit {
  form: FormGroup;
  saving = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private produitsService: ProduitsService,
    private dialogRef: MatDialogRef<AddEditProduitsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { id: number; editmo: boolean }
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(80)]],
      description: ['', Validators.maxLength(500)],
      price: [null, [Validators.required, Validators.min(0)]],
      stock: [0, [Validators.required, Validators.min(0)]],
      imageUrl: [''],
    });
  }

  ngOnInit(): void {
    if (this.data?.editmo && this.data.id) {
      this.produitsService.getProduitsById(this.data.id).subscribe({
        next: (p) => this.form.patchValue(p),
        error: () => (this.error = 'Jouet introuvable.'),
      });
    }
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving = true;
    const produit = this.form.value;
    const request = this.data?.editmo
      ? this.produitsService.updateProduits(this.data.id, produit)
      : this.produitsService.createProduits({ ...produit, publishDate: new Date() });
    request.subscribe({
      next: () => this.dialogRef.close(true),
      error: () => {
        this.saving = false;
        this.error = "L'enregistrement a échoué. Réessayez.";
      },
    });
  }

  close(): void {
    this.dialogRef.close(false);
  }
}
