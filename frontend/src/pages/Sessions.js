import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import api from '../utils/api';
import { Plus, Calendar, CheckCircle, XCircle } from '@phosphor-icons/react';
import { toast } from 'sonner';

const Sessions = () => {
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showAttendanceModal, setShowAttendanceModal] = useState(false);
  const [formData, setFormData] = useState({ class_id: '', scheduled_date: '', notes: '' });
  const [sessionId, setSessionId] = useState(null);
  const [attendanceList, setAttendanceList] = useState([]);

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const response = await api.get('/teacher/classes');
      setClasses(response.data);
    } catch (error) {
      toast.error('Erro ao carregar turmas');
    }
  };

  const handleCreateSession = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/teacher/sessions', formData);
      const newSessionId = response.data.id;
      toast.success('Aula agendada com sucesso!');
      
      const studentsRes = await api.get(`/teacher/classes/${formData.class_id}/students`);
      setStudents(studentsRes.data);
      setAttendanceList(studentsRes.data.map(s => ({ student_id: s.id, name: s.name, status: 'present' })));
      setSessionId(newSessionId);
      setShowModal(false);
      setShowAttendanceModal(true);
    } catch (error) {
      toast.error(error.response?.data?.error || 'Erro ao agendar aula');
    }
  };

  const handleMarkAttendance = async () => {
    try {
      for (const att of attendanceList) {
        await api.post(`/teacher/sessions/${sessionId}/attendance`, {
          student_id: att.student_id,
          status: att.status,
          notes: ''
        });
      }
      toast.success('Presença registrada com sucesso!');
      setShowAttendanceModal(false);
      setFormData({ class_id: '', scheduled_date: '', notes: '' });
      setAttendanceList([]);
    } catch (error) {
      toast.error('Erro ao registrar presença');
    }
  };

  const toggleAttendance = (studentId) => {
    setAttendanceList(prev =>
      prev.map(att =>
        att.student_id === studentId
          ? { ...att, status: att.status === 'present' ? 'absent' : 'present' }
          : att
      )
    );
  };

  return (
    <Layout>
      <div className="max-w-5xl">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2" style={{ color: '#F4F0FA' }}>Aulas</h1>
            <p style={{ color: '#A291B5' }}>Agende aulas e registre a frequência</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            data-testid="create-session-button"
            className="flex items-center space-x-2 px-6 py-3 font-semibold transition-colors duration-200"
            style={{ background: '#FFB800', color: '#090412', borderRadius: '0' }}
            onMouseEnter={(e) => e.target.style.background = '#FFC933'}
            onMouseLeave={(e) => e.target.style.background = '#FFB800'}
          >
            <Plus size={20} weight="bold" />
            <span>Agendar Aula</span>
          </button>
        </div>

        <div
          className="p-8 text-center"
          style={{
            background: 'rgba(26, 11, 46, 0.6)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '0'
          }}
        >
          <Calendar size={48} weight="duotone" color="#A291B5" className="mx-auto mb-4" />
          <p className="text-lg mb-2" style={{ color: '#F4F0FA' }}>Agende uma aula para começar</p>
          <p className="text-sm" style={{ color: '#A291B5' }}>Clique em "Agendar Aula" para criar uma nova sessão e registrar a frequência dos alunos</p>
        </div>
      </div>

      {showModal && (
        <div
          className="fixed inset-0 flex items-center justify-center p-4 z-50"
          style={{ background: 'rgba(0, 0, 0, 0.8)', backdropFilter: 'blur(4px)' }}
          onClick={() => setShowModal(false)}
        >
          <div
            className="w-full max-w-md p-6"
            style={{
              background: '#1A0B2E',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '0'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold mb-6" style={{ color: '#F4F0FA' }}>Agendar Aula</h2>
            <form onSubmit={handleCreateSession} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#F4F0FA' }}>Turma</label>
                <select
                  value={formData.class_id}
                  onChange={(e) => setFormData({ ...formData, class_id: e.target.value })}
                  required
                  data-testid="session-class-select"
                  className="w-full px-4 py-3 outline-none"
                  style={{
                    background: '#090412',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: '#F4F0FA',
                    borderRadius: '0'
                  }}
                >
                  <option value="">Selecione uma turma</option>
                  {classes.map((cls) => (
                    <option key={cls.id} value={cls.id}>{cls.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#F4F0FA' }}>Data e Hora</label>
                <input
                  type="datetime-local"
                  value={formData.scheduled_date}
                  onChange={(e) => setFormData({ ...formData, scheduled_date: e.target.value })}
                  required
                  data-testid="session-date-input"
                  className="w-full px-4 py-3 outline-none"
                  style={{
                    background: '#090412',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: '#F4F0FA',
                    borderRadius: '0'
                  }}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#F4F0FA' }}>Observações</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  data-testid="session-notes-input"
                  rows="3"
                  className="w-full px-4 py-3 outline-none"
                  style={{
                    background: '#090412',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: '#F4F0FA',
                    borderRadius: '0'
                  }}
                />
              </div>
              <div className="flex space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-3 font-semibold transition-colors duration-200"
                  style={{
                    background: 'transparent',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    color: '#F4F0FA',
                    borderRadius: '0'
                  }}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  data-testid="submit-session-button"
                  className="flex-1 px-4 py-3 font-semibold transition-colors duration-200"
                  style={{ background: '#FFB800', color: '#090412', borderRadius: '0' }}
                  onMouseEnter={(e) => e.target.style.background = '#FFC933'}
                  onMouseLeave={(e) => e.target.style.background = '#FFB800'}
                >
                  Continuar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAttendanceModal && (
        <div
          className="fixed inset-0 flex items-center justify-center p-4 z-50"
          style={{ background: 'rgba(0, 0, 0, 0.8)', backdropFilter: 'blur(4px)' }}
        >
          <div
            className="w-full max-w-lg p-6"
            style={{
              background: '#1A0B2E',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '0'
            }}
          >
            <h2 className="text-2xl font-bold mb-6" style={{ color: '#F4F0FA' }}>Registrar Presença</h2>
            <div className="space-y-3 mb-6 max-h-96 overflow-y-auto">
              {attendanceList.map((att) => (
                <button
                  key={att.student_id}
                  onClick={() => toggleAttendance(att.student_id)}
                  data-testid={`attendance-${att.student_id}`}
                  className="w-full flex items-center justify-between p-4 transition-colors duration-200"
                  style={{
                    background: att.status === 'present' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                    border: att.status === 'present' ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid rgba(239, 68, 68, 0.3)',
                    borderRadius: '0'
                  }}
                >
                  <span style={{ color: '#F4F0FA' }}>{att.name}</span>
                  {att.status === 'present' ? (
                    <CheckCircle size={24} weight="fill" color="#10B981" />
                  ) : (
                    <XCircle size={24} weight="fill" color="#EF4444" />
                  )}
                </button>
              ))}
            </div>
            <button
              onClick={handleMarkAttendance}
              data-testid="submit-attendance-button"
              className="w-full px-4 py-3 font-semibold transition-colors duration-200"
              style={{ background: '#FFB800', color: '#090412', borderRadius: '0' }}
              onMouseEnter={(e) => e.target.style.background = '#FFC933'}
              onMouseLeave={(e) => e.target.style.background = '#FFB800'}
            >
              Salvar Presença
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Sessions;