import { Component, OnInit } from '@angular/core';
import { BankingApiService } from '../../services/banking-api.service';

@Component({
  selector: 'app-account-dashboard',
  template: `
    <div class="dashboard">
      <h2>Account Overview</h2>
      
      <div class="balance-summary">
        <div class="balance-card">
          <h3>Total Balance</h3>
          <p class="amount">\${{ totalBalance | number:'1.2-2' }}</p>
        </div>
        <div class="balance-card">
          <h3>Available Credit</h3>
          <p class="amount">\${{ availableCredit | number:'1.2-2' }}</p>
        </div>
      </div>

      <div class="accounts-grid">
        <div *ngFor="let account of accounts" class="account-card">
          <h4>{{ account.type }}</h4>
          <p class="account-number">****{{ account.number }}</p>
          <p class="balance">\${{ account.balance | number:'1.2-2' }}</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard { padding: 20px; }
    .balance-summary { display: flex; gap: 20px; margin-bottom: 20px; }
    .balance-card { background: #f5f5f5; padding: 20px; border-radius: 8px; flex: 1; }
    .balance-card h3 { margin: 0 0 10px 0; color: #666; }
    .amount { font-size: 24px; font-weight: bold; color: #333; margin: 0; }
    .accounts-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 20px; }
    .account-card { background: white; border: 1px solid #ddd; padding: 20px; border-radius: 8px; }
    .account-card h4 { margin: 0 0 10px 0; }
    .account-number { color: #999; font-size: 14px; }
    .balance { font-size: 20px; font-weight: bold; color: #2c3e50; }
  `]
})
export class AccountDashboardComponent implements OnInit {
  totalBalance = 45250.75;
  availableCredit = 12000.00;
  accounts = [
    { type: 'Savings Account', number: '4521', balance: 25250.75 },
    { type: 'Current Account', number: '7834', balance: 15000.00 },
    { type: 'Fixed Deposit', number: '9012', balance: 5000.00 }
  ];

  constructor(private bankingApiService: BankingApiService) { }

  ngOnInit(): void {
  }
}
