import { Component,
  OnChanges,
  OnInit,
   AfterContentInit,
   AfterViewInit,
   DoCheck,
   AfterViewChecked,
   AfterContentChecked,
   OnDestroy,
   Input, 
   ContentChild,
   ElementRef,
   ViewChild} from '@angular/core';

@Component({
  selector: 'app-comp-a',
  templateUrl: './comp-a.component.html',
  styleUrls: ['./comp-a.component.css']
})
export class CompAComponent implements OnChanges,OnInit,
   AfterContentInit,AfterViewInit,DoCheck,
   AfterViewChecked,
   AfterContentChecked,
   OnDestroy
 {

//@Input()------>we can send the data from p---to---c

@Input('amount') amount :any;
@Input('location') location :any;

// i want to add 200 rupees what ever i am getting from parent 
  

  //Life cycle hook wahtever data u r receing from parent --> 
  //if you want to do some action on that data the palce is that ngonchanges
 //STAGE for working @input (position)  -- prebuiitin event of copnnt like (button click)
designation="";
ngOnChanges(): void {
  console.log('R u working');
  this.amount = Number(this.amount)+200 ;

if(this.location=="Bangulor"){
  this.designation = "Saftware Engineer";

}
  
  console.log("Onchanges are working");



}


  //wen your compnent loads then automatically it will be load
  //subscriptions 

  //we can prepare the subscriptions into the ngonint  //Routing
  ngOnInit(): void {
      console.log ("ngOninit loaded");
  }

  //we can prepare the unsubscribes into the ngonint  //Routing
    
  ngOnDestroy(): void {
  
}



  @ContentChild('firstname') firstname !: ElementRef;

  johnDetails:any;
  //if you want to handle content related stuff then you can use this hook
  ngAfterContentInit(): void {
      console.log("NgAFterContent init loaded");
      this.firstname.nativeElement.style.background = "yellow";
      //console.log(this.firstname.nativeElement.value);   //input 
      let value = this.firstname.nativeElement.value; //"John"
      this.johnDetails = value + "From UK";   //John From UK
  }

  studentname = "raju";
  uaerlocation="";
    //if you want to handle view related stuff then you can use this hook
@ViewChild('midname')midname !:ElementRef;

ngAfterViewInit(): void {
  console.log(this.midname); 
this.midname.nativeElement.style.background = "red";

   setTimeout(() =>{
  this.studentname="venky";
  this.uaerlocation=this.studentname+":From ap"
   },5000);

}
//in componet whatervar activity is going on it will be trigger.
ngDoCheck(): void {
  
}
//whaterevr work is going on your content then it will be trigger.
ngAfterContentChecked(): void {
  
}
//
ngAfterViewChecked(): void {
  
}


   }
