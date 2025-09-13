class Security{
    constructor(shift){
        if(shift<1 && shift>26) throw new Error("Xatolik")
        this.shift=shift
    }
    special(ch,shift){
        let code=ch.charCodeAt()
        if(code>=65 && code<=90){
            return String.fromCharCode(((code-65+shift+26)%26)+65)
        }else if(code>=97 && code<=122){
            return String.fromCharCode(((code-97+shift+26)%26)+97)
        }
    }
    encode(str){
        return str.split("").map((ch)=>this.special(ch,this.shift)).join("")
    }
    decode(str){
        return str.split("").map((ch)=>this.special(ch,-this.shift)).join("")
    }
}
let s=new Security(5)
console.log(s.encode("Sirojiddin"))
console.log(s.decode("Xnwtoniins"))
