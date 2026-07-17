// 'use client';
// import { useEffect, useState } from 'react';
// import { fetchQuestions } from '../services/api';

// export default function Home() {
//   const [questions, setQuestions] = useState<any[]>([]);
//   const [selectedQuestion, setSelectedQuestion] = useState<any | null>(null);

//   useEffect(() => {
//     fetchQuestions().then(data => setQuestions(data));
//   }, []);

//   // Flatten and Grouping logic remains the same
//   const flatList = questions.flatMap(q => {
//     // Check if topics exist and is a string
//     if (q.topics && typeof q.topics === 'string') {
//       return q.topics.split(',').map((t: string) => ({ ...q, topic: t.trim() }));
//     }
//     return [{ ...q, topic: 'General' }];
//   });

//   const grouped = flatList.reduce((acc, q) => {
//     if (!acc[q.topic]) acc[q.topic] = [];
//     acc[q.topic].push(q);
//     return acc;
//   }, {} as Record<string, any[]>);

//   if (selectedQuestion) {
//     return (
//       <main className="p-10 max-w-4xl mx-auto">
//         <button onClick={() => setSelectedQuestion(null)} className="mb-4 text-blue-600 font-bold">← Back to List</button>
//         <h1 className="text-3xl font-bold">{selectedQuestion.title}</h1>
//         <p className="mt-4 text-gray-700">Difficulty: {selectedQuestion.difficulty}</p>
//         <div className="mt-6 p-6 border rounded bg-gray-50">
//           <p>Link to Problem: <a href={selectedQuestion.description} target="_blank" className="text-blue-500 underline">Click here to view on LeetCode</a></p>
//         </div>
//         {/* We will put your Code Editor here later */}
//       </main>
//     );
//   }

//   return (
//     <main className="p-10 max-w-4xl mx-auto">
//       <h1 className="text-3xl font-bold mb-8">LeetCode Assessment</h1>
//       {Object.entries(grouped).sort().map(([topic, qs]) => (
//         <div key={topic} className="mb-8">
//           <h2 className="text-2xl font-bold text-blue-600 mb-4 border-b pb-2">{topic}</h2>
//           <div className="grid gap-3">
//             {qs.map((q) => (
//               <div 
//                 key={`${q.id}-${q.topic}`} 
//                 onClick={() => setSelectedQuestion(q)} // Sets the selected question state
//                 className="p-4 border rounded shadow hover:bg-blue-50 cursor-pointer flex justify-between items-center transition-colors"
//               >
//                 <span className="font-semibold">{q.title}</span>
//                 <span className={`px-2 py-1 rounded text-xs font-bold ${
//                   q.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
//                   q.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
//                   'bg-red-100 text-red-800'
//                 }`}>
//                   {q.difficulty}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>
//       ))}
//     </main>
//   );
// }


// 'use client';
// import { useEffect, useState, useMemo } from 'react';
// import { fetchQuestions } from '../services/api';

// export default function Home() {
//   const [questions, setQuestions] = useState<any[]>([]);
//   const [selectedQuestion, setSelectedQuestion] = useState<any | null>(null);
  
//   // New state for filters
//   const [topicFilter, setTopicFilter] = useState('All');
//   const [difficultyFilter, setDifficultyFilter] = useState('All');

//   useEffect(() => {
//     fetchQuestions().then(data => setQuestions(data));
//   }, []);

//   // Filter and derive unique lists
//   const topics = useMemo(() => ['All', ...Array.from(new Set(questions.flatMap(q => q.topics ? q.topics.split(',').map((t: string) => t.trim()) : ['General'])))], [questions]);
//   const difficulties = ['All', 'Easy', 'Medium', 'Hard'];

//   const filteredQuestions = useMemo(() => {
//     return questions.filter(q => {
//       const matchTopic = topicFilter === 'All' || (q.topics && q.topics.includes(topicFilter));
//       const matchDifficulty = difficultyFilter === 'All' || q.difficulty === difficultyFilter;
//       return matchTopic && matchDifficulty;
//     });
//   }, [questions, topicFilter, difficultyFilter]);

//   if (selectedQuestion) {
//     return (
//       <main className="p-10 max-w-4xl mx-auto">
//         <button onClick={() => setSelectedQuestion(null)} className="mb-4 text-blue-600 font-bold">← Back to List</button>
//         <h1 className="text-3xl font-bold">{selectedQuestion.title}</h1>
//         <div className="mt-6 p-6 border rounded bg-gray-50">
//           <p>Link: <a href={selectedQuestion.description} target="_blank" className="text-blue-500 underline">View on LeetCode</a></p>
//         </div>
//       </main>
//     );
//   }

//   return (
//     <main className="p-10 max-w-4xl mx-auto">
//       <h1 className="text-3xl font-bold mb-6">LeetCode Assessment</h1>
      
//       {/* Filters */}
//       <div className="flex gap-4 mb-8">
//         <select onChange={(e) => setTopicFilter(e.target.value)} className="p-2 border rounded">
//           {topics.map(t => <option key={t} value={t}>{t}</option>)}
//         </select>
//         <select onChange={(e) => setDifficultyFilter(e.target.value)} className="p-2 border rounded">
//           {difficulties.map(d => <option key={d} value={d}>{d}</option>)}
//         </select>
//       </div>

//       {/* List */}
//       <div className="grid gap-3">
//         {filteredQuestions.map((q) => (
//           <div key={q.id} onClick={() => setSelectedQuestion(q)} className="p-4 border rounded cursor-pointer hover:bg-blue-50 flex justify-between">
//             <span className="font-semibold">{q.title}</span>
//             <span className="text-xs font-bold px-2 py-1 bg-gray-100">{q.difficulty}</span>
//           </div>
//         ))}
//       </div>
//     </main>
//   );
// }

// 'use client';
// import { useEffect, useState, useMemo } from 'react';
// import { fetchQuestions } from '../services/api';
// import { topicMap } from '../utils/topicMap'; // Importing your map

// export default function Home() {
//   const [questions, setQuestions] = useState<any[]>([]);
//   const [selectedQuestion, setSelectedQuestion] = useState<any | null>(null);
//   const [topicFilter, setTopicFilter] = useState('All');
//   const [difficultyFilter, setDifficultyFilter] = useState('All');

//   useEffect(() => {
//     fetchQuestions().then(data => setQuestions(data));
//   }, []);

//   // Merge database data with your manual topicMap
//   const questionsWithTopics = useMemo(() => {
//     return questions.map(q => ({
//       ...q,
//       topics: topicMap[q.title] || ['General']
//     }));
//   }, [questions]);

//   const topics = useMemo(() => {
//     const allTopics = new Set(questionsWithTopics.flatMap(q => q.topics));
//     return ['All', ...Array.from(allTopics).sort()];
//   }, [questionsWithTopics]);

//   const filteredQuestions = useMemo(() => {
//     return questionsWithTopics.filter(q => {
//       const matchTopic = topicFilter === 'All' || q.topics.includes(topicFilter);
//       const matchDifficulty = difficultyFilter === 'All' || q.difficulty === difficultyFilter;
//       return matchTopic && matchDifficulty;
//     });
//   }, [questionsWithTopics, topicFilter, difficultyFilter]);

//   if (selectedQuestion) {
//     return (
//       <main className="p-10 max-w-4xl mx-auto">
//         <button onClick={() => setSelectedQuestion(null)} className="mb-4 text-blue-600 font-bold">← Back to List</button>
//         <h1 className="text-3xl font-bold">{selectedQuestion.title}</h1>
//         <div className="mt-6 p-6 border rounded bg-gray-50">
//           <p>Difficulty: <span className="font-bold">{selectedQuestion.difficulty}</span></p>
//           <p className="mt-4">Link: <a href={selectedQuestion.description} target="_blank" className="text-blue-500 underline">View on LeetCode</a></p>
//         </div>
//       </main>
//     );
//   }

//   return (
//     <main className="p-10 max-w-4xl mx-auto">
//       <h1 className="text-3xl font-bold mb-6">LeetCode Assessment</h1>
//       <div className="flex gap-4 mb-8">
//         <select onChange={(e) => setTopicFilter(e.target.value)} className="p-2 border rounded">
//           {topics.map(t => <option key={t} value={t}>{t}</option>)}
//         </select>
//         <select onChange={(e) => setDifficultyFilter(e.target.value)} className="p-2 border rounded">
//           {['All', 'Easy', 'Medium', 'Hard'].map(d => <option key={d} value={d}>{d}</option>)}
//         </select>
//       </div>

//       <div className="grid gap-3">
//         {filteredQuestions.map((q) => (
//           <div key={q.id} onClick={() => setSelectedQuestion(q)} className="p-4 border rounded shadow hover:bg-blue-50 cursor-pointer flex justify-between items-center transition-colors">
//             <span className="font-semibold">{q.title}</span>
//             <span className={`px-2 py-1 rounded text-xs font-bold ${
//               q.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
//               q.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
//               'bg-red-100 text-red-800'
//             }`}>{q.difficulty}</span>
//           </div>
//         ))}
//       </div>
//     </main>
//   );
// }


'use client';
import { useEffect, useState, useMemo } from 'react';
import { fetchQuestions } from '../services/api';
import { getCategoriesForTitle, manualTopicMap } from '../utils/topicMap';

export default function Home() {
  const [questions, setQuestions] = useState<any[]>([]);
  const [selectedQuestion, setSelectedQuestion] = useState<any | null>(null);
  const [topicFilter, setTopicFilter] = useState('All');
  const [difficultyFilter, setDifficultyFilter] = useState('All');

  useEffect(() => {
    fetchQuestions().then(data => setQuestions(data));
  }, []);

  // Merge database data with automatic mapping
  const questionsWithTopics = useMemo(() => {
    return questions.map(q => ({
      ...q,
      topics: manualTopicMap[q.title] || getCategoriesForTitle(q.title)
    }));
  }, [questions]);

  // Generate a sorted list of unique topics for the dropdown
  const topics = useMemo(() => {
    const allTopics = new Set(questionsWithTopics.flatMap(q => q.topics));
    return ['All', ...Array.from(allTopics).sort()];
  }, [questionsWithTopics]);

  // Filter logic
  const filteredQuestions = useMemo(() => {
    return questionsWithTopics.filter(q => {
      const matchTopic = topicFilter === 'All' || q.topics.includes(topicFilter);
      const matchDifficulty = difficultyFilter === 'All' || q.difficulty === difficultyFilter;
      return matchTopic && matchDifficulty;
    });
  }, [questionsWithTopics, topicFilter, difficultyFilter]);

  if (selectedQuestion) {
    return (
      <main className="p-10 max-w-4xl mx-auto">
        <button onClick={() => setSelectedQuestion(null)} className="mb-4 text-blue-600 font-bold hover:underline">← Back to List</button>
        <h1 className="text-3xl font-bold">{selectedQuestion.title}</h1>
        <div className="mt-6 p-6 border rounded bg-gray-50 shadow-sm">
          <p className="mb-2">Difficulty: <span className="font-bold">{selectedQuestion.difficulty}</span></p>
          <p>Topics: <span className="text-gray-600">{selectedQuestion.topics.join(', ')}</span></p>
          <p className="mt-4">Link: <a href={selectedQuestion.description} target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">View on LeetCode</a></p>
        </div>
      </main>
    );
  }

  return (
    <main className="p-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">LeetCode Assessment</h1>
      
      <div className="flex gap-4 mb-8">
        <select onChange={(e) => setTopicFilter(e.target.value)} className="p-2 border rounded shadow-sm">
          {topics.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <select onChange={(e) => setDifficultyFilter(e.target.value)} className="p-2 border rounded shadow-sm">
          {['All', 'Easy', 'Medium', 'Hard'].map(d => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      <div className="grid gap-3">
        {filteredQuestions.map((q) => (
          <div key={q.id} onClick={() => setSelectedQuestion(q)} className="p-4 border rounded shadow hover:bg-blue-50 cursor-pointer flex justify-between items-center transition-colors">
            <span className="font-semibold">{q.title}</span>
            <span className={`px-2 py-1 rounded text-xs font-bold ${
              q.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
              q.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`}>{q.difficulty}</span>
          </div>
        ))}
      </div>
    </main>
  );
}