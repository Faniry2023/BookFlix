import { Component, inject, OnInit, signal } from '@angular/core';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import { PageStore } from '../../store/page.store';
import { MatDialog } from '@angular/material/dialog';
import { Paysim } from '../../components/paysim/paysim';
import { PaysimStore } from '../../store/paysim.store';
import { InfoPaiDevHelper } from '../../helper/paysim/info-pai-dev-helper';
import { UserStore } from '../../store/user.store';

@Component({
  selector: 'app-subscription',
  imports: [Header,Footer],
  templateUrl: './subscription.html',
  styleUrl: './subscription.css',
})
export class Subscription implements OnInit{
  private dialog = inject(MatDialog);
  pageStore = inject(PageStore);
  valueQr= signal<string | null>(null);
  paysimStore = inject(PaysimStore);
  userStore = inject(UserStore);
  async ngOnInit(){
    this.pageStore.setPageState('subscription');
    //await this.userStore.Me();
  }
  goToPaySim(){
    window.open('https://paysim-yy8x.onrender.com/','_blank');
  }
  async goToPay(level: number, price: number){
    const infoPay: InfoPaiDevHelper = {
      apiKey : 'paysim_098f1e981e93b4e7efbd2a4f1d80f7f7a785eed2d0d5e230d01cf1a33e684cef',
      idOrder:  'bookflix_v01',
      totalprice: price,
      infoNumber: '0341960545',
      email: 'bookflix@gmail.com'
    }
    await this.paysimStore.getInfo(infoPay);
      if(!this.paysimStore.isError()){
        const ref = this.dialog.open(Paysim,{
          width: '400px',
          maxWidth: '92vw',
          autoFocus: false,
          disableClose: true,
          data: {
            level: level,
            price: price,
          },
        });
        ref.afterClosed().subscribe(async () =>{
          await this.paysimStore.disconnect();
          this.paysimStore.reset();
        });
    }

  }
}
