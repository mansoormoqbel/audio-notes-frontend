import React, { useState, useRef } from 'react';


export default function Recorder({ onSaved }) {
    const [recording, setRecording] = useState(false);
    const [mediaRecorder, setMediaRecorder] = useState(null);
    const [chunks, setChunks] = useState([]);
    const audioRef = useRef(null);


    async function startRecording() {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mr = new MediaRecorder(stream);
        setMediaRecorder(mr);
        setChunks([]);
        mr.ondataavailable = e => setChunks(prev => [...prev, e.data]);
        mr.onstop = async () => {   
        const blob = new Blob(chunks, { type: 'audio/webm' });
        // تحويل إلى ملف وإرساله
        const file = new File([blob], `note-${Date.now()}.webm`, { type: 'audio/webm' });


        // إرسال عبر fetch
        const fd = new FormData();
        fd.append('file', file);
        fd.append('title', 'ملاحظة صوتية');
        // إن أردت المدة: يمكن حسابها من الـ blob (أو من MediaRecorder events)


        /* const res = await fetch('http://localhost:8000/api/notes', {
            method: 'POST',
            body: fd,
            credentials: 'include',
        });
        if (res.ok) {
            const data = await res.json();
            onSaved && onSaved(data);
        } else {
            alert('فشل تحميل الملف');
        } */
        try {
            const res = await fetch('http://localhost:8000/api/notes', {
                method: 'POST',
                body: fd,
                credentials: 'include',
            });
            if (res.ok) {
                const data = await res.json();
                onSaved && onSaved(data);
            } else {
                alert('فشل تحميل الملف');
            }
        } catch (error) {
            alert('حدث خطأ في الاتصال بالسيرفر');
            console.error(error);
        }

        };
        mr.start();
        setRecording(true);
    }


    function stopRecording() {
        if (mediaRecorder) mediaRecorder.stop();
        setRecording(false);
    }
    return (
        <div>
            <button onClick={() => (recording ? stopRecording() : startRecording())}>
                {recording ? 'إيقاف' : 'تسجيل'}
            </button>
        </div>
    );
}