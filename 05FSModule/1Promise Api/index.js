
import * as fs from 'fs/promises';


// 1 => Creating Dictory / Folder ;;;

// try {
//     await fs.mkdir('c://JamKhan', { recursive: true});
//     console.log('Folder is Creatated');
// } catch (error) {
//     console.log(error);
// }

// 2 => Read Content of Folder ;;;;

// try {
    
// const files = await fs.readdir ('c://JamKhan');
// for(const file of files) {
//     console.log(file)
// }
// } catch (error) {
//     console.log(error);
// }


// 3 => Remove Folder / Directory ;;;;

// try {
    
//     await fs.rmdir('c://Jam ');
//     console.log('Folder is Removed');

// } catch (error) {
//     console.log(error);

// }

// 4 => Create a file and write content to it ;;;;

// try {
//     await fs.writeFile('README.md', "Hello Yousaf Khan");
//     console.log('File is Created and Content is Written');
// } catch (error) {
//     console.log(error);

// }

// 5 => Read File Content ;;;;

// try {
//     const data = await fs.readFile('README.md' , 'utf-8');
//     console.log(data);
// } catch (error) {
//     console.log(error);
// }

// 6 => Append Content to File ;;;;

// try {
//     await fs.appendFile('README.md', "Node js is Awesome");
//     console.log('Content is Appended to File');
// } catch (error) {
//     console.log(error);
// }

// 7 => Copy File ;;;;

// try {
//     await fs.copyFile("README.md", 'info.txt')
// } catch (error) {
//     console.log(error);
// }


// 8 => Get File Information ;;;;


try {
    const info = await fs.stat("info.txt");
    // console.log(info);
    console.log(info.isDirectory());
    console.log(info.isFile());
} catch (error) {
    console.log(error)
    
}


