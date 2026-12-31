export type LearningResource = { id:string; type:"AUDIO_NARRATION"|"EXPLAINER_VIDEO"|"AUDIO_OVERVIEW"|"STUDY_GUIDE"; title:string; description:string|null; url:string; languageTag:string|null; transcript:string|null; captionsUrl:string|null; durationSeconds:number|null; };
export type ReaderChapter = { position:number; title:string|null; text:string };
export type Work = {slug:string;title:string;author:string;language:string;category:string;description:string;rights:string;coverUrl?:string|null;coverSourceUrl?:string|null;priceCents?:number|null;currency?:string;resources?:LearningResource[];chapters?:ReaderChapter[];};
export const works: Work[] = [
 {slug:"the-prophet",title:"The Prophet",author:"Kahlil Gibran",language:"English",category:"Philosophy",description:"Poetic reflections on life and human experience.",rights:"Public domain edition — verify source before publication."},
 {slug:"the-art-of-war",title:"The Art of War",author:"Sun Tzu",language:"Chinese",category:"History",description:"An ancient treatise on strategy and leadership.",rights:"Original text is public domain; translation rights vary."},
 {slug:"the-trial",title:"The Trial",author:"Franz Kafka",language:"German",category:"Literature",description:"A landmark work of modernist fiction.",rights:"Verify edition and translation rights."}
];
export const languages=["English","Kiswahili","Arabic","Chinese","French","Spanish","German","Japanese","Portuguese","Hindi"];
export const categories=["Literature","History","Philosophy","Science","Culture","Religion","Technology","Computer Science","Programming","Software Engineering","Artificial Intelligence & Machine Learning","Cybersecurity","Ethical Hacking & Digital Forensics","Linux & Open Source","Networking & Cloud Computing","Operating Systems","Databases & Data Engineering","Web Development","Mobile Development","Electronics & Robotics","Mathematics & Statistics"];
