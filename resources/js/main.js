const TYPE_RANDOM_THOUGHT = 0
const TYPE_BLOG = 1

async function ensureDir(path) {
    try {
        await Neutralino.filesystem.getStats(path)
        return
    }catch(e) {
        await Neutralino.filesystem.createDirectory(path)
    }
}

async function kickImgr(path, template) {
    await ensureDir(path)
    // Mac決め打ち。-a MdImgrだと何故かtemplateの中の$が展開されてしまうのでフルパスで。
    await Neutralino.os.execCommand(`open /Applications/MdImgr.app --args '${path}' '${template}'`)
}

async function KickBlog(dirName) {
    let path = await Neutralino.filesystem.getJoinedPath(BLOG_ROOT, dirName)
    let template = `![images/${dirName}/$1]` + '({{"/assets/images/' + dirName + '/$1" | absolute_url}})'
    console.log(`Blog: ${path}, template=${template}`)
    await kickImgr(path, template)
}

async function KickRandomThought(dirName) {
    try {
        let path = await Neutralino.filesystem.getJoinedPath(RANDOM_THOUGHT_ROOT, dirName)
        let template = `![imgs/${dirName}/\$1](imgs/${dirName}/\$1)`
        console.log(`Ramdom Thoughts: ${path}, template=${template}`)
        await kickImgr(path, template)
    }catch (e) {
        console.error(e);
    }
}

async function LaunchMdImgr() {
    let select = document.getElementById('select-type')
    let symbol = document.getElementById('input-symbol')

    let dirName = symbol.value
    let typeIndex = select.selectedIndex

    if(typeIndex == TYPE_RANDOM_THOUGHT) {
        await KickRandomThought(dirName)
    } else {
        await KickBlog(dirName)
    }
}

/*
    Function to handle the window close event by gracefully exiting the Neutralino application.
*/
function onWindowClose() {
    Neutralino.app.exit();
}


Neutralino.init();
Neutralino.events.on("windowClose", onWindowClose);

document.getElementById('button-launch').addEventListener('mousedown', LaunchMdImgr);
