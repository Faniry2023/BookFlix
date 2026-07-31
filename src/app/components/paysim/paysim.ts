import { AfterViewInit, Component, computed, effect, ElementRef, inject, OnInit, untracked, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DecimalPipe } from '@angular/common';
import * as QRCode from 'qrcode';
import { PaysimStore } from '../../store/paysim.store';
import { UserStore } from '../../store/user.store';
import { UpdateSubscriptionHelper } from '../../helper/update-subscription-helper';

interface PaysimDialogData {
  level: number;
  price: number;
}

@Component({
  selector: 'app-paysim',
  imports: [MatDialogModule,MatProgressSpinnerModule,DecimalPipe],
  templateUrl: './paysim.html',
  styleUrl: './paysim.css',
})
export class Paysim implements OnInit, AfterViewInit {
  private dialogRef = inject(MatDialogRef<Paysim>);
  data = inject<PaysimDialogData>(MAT_DIALOG_DATA);
  paysimStore = inject(PaysimStore);
  userStore = inject(UserStore);

  @ViewChild('qrCanvas') qrCanvas!: ElementRef<HTMLCanvasElement>;

  qrGenerated = false;
  payId = computed(() =>{
    const key = this.paysimStore.valueqr()?.valueKey;
    return key?.match(/id:([^/]+)/)?.[1] ?? null;
  });

  qrText = computed(() => this.paysimStore.valueqr()?.valueKey ?? '');

  constructor(){
    effect(() =>{
      if(this.qrText() && this.qrCanvas && this.qrGenerated){
        this.generateQrCode();
      }
    });

    effect(async () => {
      if(this.paysimStore.isValide()){
        untracked(() => this.confirmSubscription());
      }
    });
  }
  private async confirmSubscription(){
    const updateLevel: UpdateSubscriptionHelper = {
      id_user: this.userStore.user()?.id!,
      level : this.data.level
    }
    await this.userStore.UpdateLevel(updateLevel);
    if(!this.userStore.isError()){
      setTimeout(() => this.dialogRef.close(true) ,5000);
    }
  }

  async ngOnInit() {
    const id = this.payId();
    console.log('id du payment : ' + id);
    await this.paysimStore.connectProject(id!);
    console.log('qr : ' + this.paysimStore.valueqr()?.valueKey);
  };

  ngAfterViewInit() {
    if (this.qrText()) {
      this.generateQrCode();
    }
  };
  private async generateQrCode() {
    if (!this.qrCanvas) return;
    this.qrGenerated = true;
    try {
      await QRCode.toCanvas(this.qrCanvas.nativeElement, this.qrText(), {
        width: 220,
        margin: 1,
      });
    } catch (err) {
      console.error('Erreur génération QR code', err);
    }
  };
  cancel() {
    this.dialogRef.close(false);
  }

}
