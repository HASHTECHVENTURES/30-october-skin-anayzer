
import React, { useState } from 'react';
import { UserData } from '../types';

interface QuestionnaireProps {
  onSubmit: (data: UserData) => void;
}

const Questionnaire: React.FC<QuestionnaireProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<UserData>({
    name: '', age: '', gender: '', country: '', city: '', state: '',
    profession: '', workingTime: '9am - 5pm', acUsage: 'No', smoking: 'No', waterQuality: 'Good',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };
  
  const renderInput = (name: keyof UserData, label: string, placeholder: string, type: string = 'text') => (
      <div className="mb-4">
        <label htmlFor={name} className="block mb-2 text-sm font-medium text-gray-900">{label}</label>
        <input
          type={type}
          id={name}
          name={name}
          value={formData[name]}
          onChange={handleChange}
          placeholder={placeholder}
          required
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-teal-500 focus:border-teal-500 block w-full p-2.5"
        />
      </div>
  );
  
  const renderSelect = (name: keyof UserData, label: string, options: string[]) => (
      <div className="mb-4">
          <label htmlFor={name} className="block mb-2 text-sm font-medium text-gray-900">{label}</label>
          <select
              id={name}
              name={name}
              value={formData[name]}
              onChange={handleChange}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-teal-500 focus:border-teal-500 block w-full p-2.5"
          >
              {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>
      </div>
  );


  return (
    <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-200">
      <h2 className="text-3xl font-bold text-center mb-2 text-teal-600">Tell Us About Yourself</h2>
      <p className="text-center text-slate-500 mb-8">This helps our AI provide a more accurate analysis.</p>
      <form onSubmit={handleSubmit}>
        <div className="grid md:grid-cols-2 md:gap-6">
            {renderInput('name', 'Name', 'e.g. Jane Doe')}
            {renderInput('age', 'Age', 'e.g. 28', 'number')}
        </div>
        <div className="grid md:grid-cols-2 md:gap-6">
            {renderInput('gender', 'Gender', 'e.g. Female')}
            {renderInput('profession', 'Working Profession', 'e.g. Software Engineer')}
        </div>
         <div className="grid md:grid-cols-3 md:gap-6">
            {renderInput('country', 'Country', 'e.g. USA')}
            {renderInput('state', 'State', 'e.g. California')}
            {renderInput('city', 'City', 'e.g. San Francisco')}
        </div>
        <hr className="my-6"/>
        <div className="grid md:grid-cols-2 md:gap-6">
            {renderSelect('workingTime', 'Working Time', ['9am - 5pm', 'Flexible', 'Night Shift', 'Mostly Outdoors'])}
            {renderSelect('acUsage', 'Do you use AC?', ['Yes', 'No', 'Occasionally'])}
            {renderSelect('smoking', 'Do you smoke?', ['Yes', 'No', 'Occasionally'])}
            {renderSelect('waterQuality', 'Local Water Quality', ['Good', 'Average', 'Poor', "Don't know"])}
        </div>

        <div className="mt-8 text-center">
            <button type="submit" className="w-full sm:w-auto bg-teal-500 text-white font-bold py-3 px-12 rounded-full shadow-lg hover:bg-teal-600 transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-teal-300">
                Next: Capture Photos
            </button>
        </div>
      </form>
    </div>
  );
};

export default Questionnaire;
