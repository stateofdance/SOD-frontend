import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';

const productMapping = new Map<string, string>([
  ["ticket", "Ticket"],
  ["rental", "Room Rental"],
  ["recital", "Recital"]
]);

@Component({
  selector: 'app-success-buy',
  imports: [],
  templateUrl: './success-buy.html',
  styleUrl: './success-buy.css',
})
export class SuccessBuy implements OnInit{
  productType = signal<string|undefined>(undefined);

  constructor(private route: ActivatedRoute, private router: Router){}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params: ParamMap) => {
      const type = params.get('type');
      if (type) {
        this.productType.set(productMapping.get(type))
      }

      if (!this.productType())
        this.router.navigate(['/']);
    })
  }
}