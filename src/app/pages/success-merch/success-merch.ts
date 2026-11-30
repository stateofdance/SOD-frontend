import { Component, signal } from '@angular/core';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';

const productMapping = new Map<string, string>([
  ["merchandise", "Merchandise"],
]);

@Component({
  selector: 'app-success-merch',
  imports: [],
  templateUrl: './success-merch.html',
  styleUrl: './success-merch.css',
})
export class SuccessMerch {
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
