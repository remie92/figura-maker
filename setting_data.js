const example_image=document.getElementById("example_image");
const example_title=document.getElementById("example_title");
class Setting {

    constructor(name,default_image,element_id) {
        this.name = name;
        this.default_image = default_image;
        this.element_id=element_id;
        this.element=document.getElementById(element_id);
        this.element_div=document.getElementById(element_id+"_div");
        this.element_div.addEventListener("mouseenter", (event) => {
            example_image.src=default_image;
            example_title.textContent=this.name;
        })
    }
}

settings=[]

settings.push(new Setting("Avatar Name","setting_images/avatar_name.png","setting_avatar_name"))
settings.push(new Setting("Description","setting_images/avatar_description.png","setting_description"))

settings.push(new Setting("Author Name","setting_images/author_name.png","setting_author_name"))

settings.push(new Setting("Cape Toggle","setting_images/avatar_cape.png","setting_cape_toggle"))

console.log(settings);   // "Ada <ada@example.com>"