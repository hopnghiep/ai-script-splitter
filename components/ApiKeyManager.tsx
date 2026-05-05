
import React, { useState, useEffect } from 'react';
import { ApiKeyConfig } from '../types';
import TrashIcon from './icons/TrashIcon';
import EditIcon from './icons/EditIcon';
import KeyIcon from './icons/KeyIcon';
import PlusIcon from './icons/PlusIcon';
import { useI18n } from '../contexts/I18nContext';

interface ApiKeyManagerProps {
  apiKeys: ApiKeyConfig[];
  onKeysChange: (keys: ApiKeyConfig[]) => void;
}

const ApiKeyManager: React.FC<ApiKeyManagerProps> = ({ apiKeys, onKeysChange }) => {
  const { t } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const [bulkInput, setBulkInput] = useState('');
  const [showBulkInput, setShowBulkInput] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');

  // Bulk add keys
  const handleBulkAdd = () => {
    if (!bulkInput.trim()) return;
    const lines = bulkInput.split('\n');
    const newKeys: ApiKeyConfig[] = [];
    
    lines.forEach((line) => {
      const trimmed = line.trim();
      if (trimmed && !apiKeys.some(k => k.key === trimmed)) {
        newKeys.push({
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
          key: trimmed,
          name: `Key ${apiKeys.length + newKeys.length + 1}`,
          isActive: true
        });
      }
    });

    onKeysChange([...apiKeys, ...newKeys]);
    setBulkInput('');
    setShowBulkInput(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm(t('confirmDeleteKey'))) {
      onKeysChange(apiKeys.filter(k => k.id !== id));
    }
  };

  const startEditing = (key: ApiKeyConfig) => {
    setEditingId(key.id);
    setEditingName(key.name);
  };

  const saveEditing = () => {
    if (editingId) {
      onKeysChange(apiKeys.map(k => k.id === editingId ? { ...k, name: editingName } : k));
      setEditingId(null);
      setEditingName('');
    }
  };

  const activeCount = apiKeys.length;

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-600 text-cyan-400 px-4 py-2 rounded-md transition-colors shadow-sm"
      >
        <KeyIcon className="w-5 h-5" />
        <span className="font-semibold">{t('manageApiKeysBtn')}</span>
        <span className="bg-gray-900 text-xs px-2 py-0.5 rounded-full text-gray-400 ml-1">
          {activeCount}
        </span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-center z-50 p-4" onClick={() => setIsOpen(false)}>
          <div className="bg-gray-900 rounded-xl shadow-2xl border border-gray-700 w-full max-w-2xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
            
            {/* Header */}
            <div className="p-6 border-b border-gray-800 flex justify-between items-center">
              <h2 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
                <KeyIcon className="w-6 h-6" />
                {t('manageApiKeysTitle')}
              </h2>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              
              {/* Bulk Add Section */}
              <div className="mb-6">
                {!showBulkInput ? (
                  <button 
                    onClick={() => setShowBulkInput(true)}
                    className="flex items-center gap-2 text-sm font-semibold text-green-400 hover:text-green-300 transition-colors"
                  >
                    <PlusIcon className="w-4 h-4" />
                    {t('addKeysButton')}
                  </button>
                ) : (
                  <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                    <label className="block text-sm font-medium text-gray-300 mb-2">{t('pasteKeysLabel')}</label>
                    <textarea
                      value={bulkInput}
                      onChange={(e) => setBulkInput(e.target.value)}
                      placeholder={t('pasteKeysPlaceholder')}
                      className="w-full bg-gray-900 border border-gray-600 rounded-md p-3 text-gray-200 text-sm focus:ring-2 focus:ring-cyan-500 min-h-[100px]"
                    />
                    <div className="flex justify-end gap-3 mt-3">
                      <button 
                        onClick={() => setShowBulkInput(false)}
                        className="px-3 py-1.5 text-sm text-gray-400 hover:text-white"
                      >
                        {t('cancelButton')}
                      </button>
                      <button 
                        onClick={handleBulkAdd}
                        className="px-3 py-1.5 text-sm bg-green-600 hover:bg-green-700 text-white rounded-md font-medium"
                      >
                        {t('addKeysConfirm')}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Keys Table */}
              {apiKeys.length === 0 ? (
                <div className="text-center py-10 text-gray-500 italic">
                  {t('noKeysFound')}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-gray-700 text-gray-400 text-sm">
                        <th className="py-2 px-3 font-medium">{t('keyNameHeader')}</th>
                        <th className="py-2 px-3 font-medium">{t('keyValueHeader')}</th>
                        <th className="py-2 px-3 font-medium text-right">{t('actionsHeader')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                      {apiKeys.map((k) => (
                        <tr key={k.id} className="group hover:bg-gray-800/50 transition-colors">
                          <td className="py-3 px-3 text-gray-200 font-medium">
                            {editingId === k.id ? (
                              <input 
                                autoFocus
                                value={editingName}
                                onChange={e => setEditingName(e.target.value)}
                                onBlur={saveEditing}
                                onKeyDown={e => e.key === 'Enter' && saveEditing()}
                                className="bg-gray-700 border border-gray-600 rounded px-2 py-1 text-white w-full"
                              />
                            ) : (
                              <div className="flex items-center gap-2">
                                <span>{k.name}</span>
                                <button onClick={() => startEditing(k)} className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-cyan-400">
                                  <EditIcon className="w-4 h-4" />
                                </button>
                              </div>
                            )}
                          </td>
                          <td className="py-3 px-3 text-gray-400 font-mono text-xs truncate max-w-[200px]">
                            {k.key.substring(0, 8)}...{k.key.substring(k.key.length - 4)}
                          </td>
                          <td className="py-3 px-3 text-right">
                            <button 
                              onClick={() => handleDelete(k.id)}
                              className="text-red-500 hover:text-red-400 p-1 hover:bg-red-900/20 rounded"
                              title={t('deleteKeyTooltip')}
                            >
                              <TrashIcon className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
            
            <div className="p-4 border-t border-gray-800 flex justify-end">
                <button onClick={() => setIsOpen(false)} className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-md font-medium">
                    {t('closeButton')}
                </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ApiKeyManager;
