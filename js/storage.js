// Save the player's progress so the colony is still there when they return.
const Store={key:'antoria-save',state:null,
defaults(){return{player:'Player',colony:'My Colony',food:30,ants:{worker:5,soldier:0,scout:0},collected:0,points:0,upgrades:[],kills:0,best:0,favs:[]}},
load(){try{this.state={...this.defaults(),...JSON.parse(localStorage.getItem(this.key)||'{}')}}catch(e){this.state=this.defaults()}return this.state},
save(){try{localStorage.setItem(this.key,JSON.stringify(this.state))}catch(e){console.warn('Could not save',e)}},
reset(){this.state=this.defaults();this.save()}};
