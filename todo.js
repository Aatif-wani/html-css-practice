const array=[
    {
        name:'washing car',
        date:'2026-12-02'
    }
];
rendertodo();
function rendertodo(){
    let todoList ='';
        for(let i =0;i<array.length;i++){
            const todo = array[i];
            const html = `
            <div>${todo.name}</div>
            <div>${todo.date}</div>
             
            <button class="delete-button js-delete"
            onclick ="remove(${i});">
            Delete 
            </button>

             `;
            todoList += html;
        }
        document.querySelector('.js-add-html')
        .innerHTML = todoList;
}

function addtext(){

    const text = document.querySelector('.js-text');
    const date = document.querySelector('.js-date');
    array.push({
        name : text.value,
        date : date.value
    });
    text.value='';
    date.value='';
    rendertodo();
}
function remove(i){
  array.splice(i, 1);
 rendertodo();
}


     
    
    

    
