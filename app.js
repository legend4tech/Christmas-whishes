class GiftCard {
  constructor(name, relationship) {
    this.name = name;
    this.relationship = relationship;
    this.container = document.getElementById("app");
  }

  generateMessage() {
    return `
      <div class="card">
        <h1>Merry Christmas 🎄</h1>
        <h2>To my ${this.relationship}, ${this.name}</h2>
        <p>
          Since i started this journey or even before that you above everyone else were ready to support me.
          Even when i wanted to go into aerospace or something else you were there to support it, you felt and did everything in your power to support me and at the time it was really what i needed. <p/>
        <p>
          You're the best person any person can ask for 
          and your positive impact and enrgy omo these are sides that i hope i get to see next year too</p>
         <p>
           Today i got to see a part of all the things you've been telling me about ES6 classes and modules and how powerful they are.
           And i just thought i really couldn't have made it here if i had never met you.
           The field is scary and everytime i see new stuff and i get reminded how far off i still am.
         </p>

         <p> 
           This message was not suppose to be long cause i didn't want to waste most of your time but there's just so much to say in all Thank you for always being there for me.
         </p>
        <p>  Your consistency, support, and effort don’t go unnoticed.
          I truly appreciate everything you do.</p>
        
        <div class="footer">
          Created with ❤️ & JavaScript
        </div>
      </div>
    `;
  }

  render() {
    this.container.innerHTML = this.generateMessage();
  }
}

/* ===== CALL IT HERE ===== */
// Replace values anytime — reusable
const gift = new GiftCard("Legend", "Mentor and brother");
gift.render();
