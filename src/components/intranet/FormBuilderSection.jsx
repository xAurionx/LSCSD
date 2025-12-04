import { useState, useEffect } from 'react'
import '../../styles/intranet/FormBuilderSection.css'
import { dynamicFormsAPI } from '../../services/api'

function FormBuilderSection() {
  const [view, setView] = useState('list') // 'list', 'create', 'edit', 'preview'
  const [forms, setForms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [currentForm, setCurrentForm] = useState({
    title: '',
    description: '',
    category: '',
    fields: [],
    settings: {
      requireAuth: true,
      allowAnonymous: false,
      notifyOnSubmit: true,
      maxSubmissions: 0
    }
  })

  const [editingField, setEditingField] = useState(null)

  // Cargar formularios al montar el componente
  useEffect(() => {
    loadForms()
  }, [])

  const loadForms = async () => {
    try {
      setLoading(true)
      const data = await dynamicFormsAPI.getAll()
      setForms(data)
      setError(null)
    } catch (err) {
      console.error('Error loading forms:', err)
      setError('Error al cargar los formularios')
    } finally {
      setLoading(false)
    }
  }

  const fieldTypes = [
    { value: 'text', label: 'Texto Corto', icon: 'fa-font' },
    { value: 'textarea', label: 'Texto Largo', icon: 'fa-align-left' },
    { value: 'email', label: 'Email', icon: 'fa-envelope' },
    { value: 'phone', label: 'Teléfono', icon: 'fa-phone' },
    { value: 'number', label: 'Número', icon: 'fa-hashtag' },
    { value: 'date', label: 'Fecha', icon: 'fa-calendar' },
    { value: 'select', label: 'Lista Desplegable', icon: 'fa-list' },
    { value: 'radio', label: 'Opción Única', icon: 'fa-circle' },
    { value: 'checkbox', label: 'Casillas de Verificación', icon: 'fa-check-square' },
    { value: 'file', label: 'Subir Archivo', icon: 'fa-upload' }
  ]

  const handleCreateNew = () => {
    setCurrentForm({
      title: '',
      description: '',
      category: '',
      fields: [],
      settings: {
        requireAuth: true,
        allowAnonymous: false,
        notifyOnSubmit: true,
        maxSubmissions: 0
      }
    })
    setView('create')
  }

  const handleAddField = (type) => {
    const newField = {
      id: Date.now(),
      type: type,
      label: '',
      placeholder: '',
      required: false,
      options: type === 'select' || type === 'radio' || type === 'checkbox' ? [''] : [],
      validation: {}
    }
    setCurrentForm({
      ...currentForm,
      fields: [...currentForm.fields, newField]
    })
    setEditingField(newField.id)
  }

  const handleUpdateField = (fieldId, updates) => {
    setCurrentForm({
      ...currentForm,
      fields: currentForm.fields.map(field => 
        field.id === fieldId ? { ...field, ...updates } : field
      )
    })
  }

  const handleDeleteField = (fieldId) => {
    setCurrentForm({
      ...currentForm,
      fields: currentForm.fields.filter(field => field.id !== fieldId)
    })
  }

  const handleSaveForm = async () => {
    try {
      setLoading(true)
      const formData = {
        title: currentForm.title,
        description: currentForm.description,
        category: currentForm.category,
        fields: currentForm.fields.map((field, index) => ({
          id: field.id,
          type: field.type,
          label: field.label,
          placeholder: field.placeholder,
          required: field.required,
          options: field.options,
          validation: field.validation
        })),
        settings: currentForm.settings
      }

      const savedForm = await dynamicFormsAPI.create(formData)
      await loadForms()
      setView('list')
      setError(null)
    } catch (err) {
      console.error('Error saving form:', err)
      setError('Error al guardar el formulario')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteForm = async (id) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este formulario?')) {
      return
    }

    try {
      setLoading(true)
      await dynamicFormsAPI.delete(id)
      await loadForms()
      setError(null)
    } catch (err) {
      console.error('Error deleting form:', err)
      setError('Error al eliminar el formulario')
    } finally {
      setLoading(false)
    }
  }

  const handleChangeStatus = async (id, newStatus) => {
    try {
      setLoading(true)
      await dynamicFormsAPI.changeStatus(id, newStatus)
      await loadForms()
      setError(null)
    } catch (err) {
      console.error('Error changing status:', err)
      setError('Error al cambiar el estado')
    } finally {
      setLoading(false)
    }
  }

  const handleFieldReorder = (index, direction) => {
    const newFields = [...currentForm.fields];
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    [newFields[index], newFields[newIndex]] = [newFields[newIndex], newFields[index]];
    
    setCurrentForm({ ...currentForm, fields: newFields });
  }

  const handleAddOption = (fieldId) => {
    const field = currentForm.fields.find(f => f.id === fieldId);
    if (field) {
      handleUpdateField(fieldId, { 
        options: [...field.options, ''] 
      });
    }
  }

  const handleUpdateOption = (fieldId, optionIndex, value) => {
    const field = currentForm.fields.find(f => f.id === fieldId);
    if (field) {
      const newOptions = [...field.options];
      newOptions[optionIndex] = value;
      handleUpdateField(fieldId, { options: newOptions });
    }
  }

  const handleDeleteOption = (fieldId, optionIndex) => {
    const field = currentForm.fields.find(f => f.id === fieldId);
    if (field && field.options.length > 1) {
      const newOptions = field.options.filter((_, index) => index !== optionIndex);
      handleUpdateField(fieldId, { options: newOptions });
    }
  }

  const handleMoveField = (fieldId, direction) => {
    const index = currentForm.fields.findIndex(f => f.id === fieldId);
    if (
      (direction === 'up' && index > 0) ||
      (direction === 'down' && index < currentForm.fields.length - 1)
    ) {
      handleFieldReorder(index, direction);
    }
  }

  const renderFieldPreview = (field) => {
    switch (field.type) {
      case 'text':
      case 'email':
      case 'phone':
        return <input type={field.type} placeholder={field.placeholder} disabled />
      case 'textarea':
        return <textarea placeholder={field.placeholder} disabled />
      case 'number':
        return <input type="number" placeholder={field.placeholder} disabled />
      case 'date':
        return <input type="date" disabled />
      case 'select':
        return (
          <select disabled>
            <option>{field.placeholder || 'Seleccione una opción'}</option>
            {field.options.map((opt, idx) => (
              <option key={idx}>{opt}</option>
            ))}
          </select>
        )
      case 'radio':
        return (
          <div>
            {field.options.map((opt, idx) => (
              <label key={idx} style={{ display: 'block', marginBottom: '5px' }}>
                <input type="radio" name={field.id} disabled /> {opt}
              </label>
            ))}
          </div>
        )
      case 'checkbox':
        return (
          <div>
            {field.options.map((opt, idx) => (
              <label key={idx} style={{ display: 'block', marginBottom: '5px' }}>
                <input type="checkbox" disabled /> {opt}
              </label>
            ))}
          </div>
        )
      case 'file':
        return <input type="file" disabled />
      default:
        return <input type="text" disabled />
    }
  }

  if (view === 'list') {
    return (
      <div className="form-builder-section">
        <div className="section-header">
          <div className="header-content">
            <h2>Formularios Creados</h2>
            <p>Gestiona y crea formularios dinámicos para uso interno</p>
          </div>
          <button className="btn-create-form" onClick={handleCreateNew}>
            <i className="fas fa-plus"></i> Crear Nuevo Formulario
          </button>
        </div>

        {error && (
          <div className="error-message">
            <i className="fas fa-exclamation-circle"></i>
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="loading-spinner">
            <i className="fas fa-spinner fa-spin"></i>
            <p>Cargando formularios...</p>
          </div>
        ) : (
          <div className="forms-grid">
            {forms.length === 0 ? (
              <div className="no-forms">
                <i className="fas fa-clipboard-list"></i>
                <p>No hay formularios creados</p>
                <button className="btn-create-form" onClick={handleCreateNew}>
                  Crear el primer formulario
                </button>
              </div>
            ) : (
              forms.map((form) => (
                <div key={form.id} className="form-card">
                  <div className="form-card-header">
                    <div className="form-category">{form.category}</div>
                    <div className={`form-status ${form.status}`}>
                      {form.status === 'active' ? 'Activo' : form.status === 'inactive' ? 'Inactivo' : 'Archivado'}
                    </div>
                  </div>
                  <div className="form-card-body">
                    <h3>{form.title}</h3>
                    <p>{form.description}</p>
                    <div className="form-stats">
                      <div className="stat">
                        <i className="fas fa-list"></i>
                        <span>{form.fieldsCount || form.fields?.length || 0} campos</span>
                      </div>
                      <div className="stat">
                        <i className="fas fa-paper-plane"></i>
                        <span>{form.submissionsCount || 0} respuestas</span>
                      </div>
                      <div className="stat">
                        <i className="fas fa-calendar"></i>
                        <span>{new Date(form.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  <div className="form-card-actions">
                    <button className="btn-action" title="Ver respuestas">
                      <i className="fas fa-inbox"></i> Respuestas
                    </button>
                    <button className="btn-action" title="Vista previa">
                      <i className="fas fa-eye"></i> Vista
                    </button>
                    <button 
                      className="btn-action danger" 
                      title="Eliminar"
                      onClick={() => handleDeleteForm(form.id)}
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    )
  }

  if (view === 'create' || view === 'edit') {
    return (
      <div className="form-builder-section">
        <div className="builder-header">
          <button className="btn-back" onClick={() => setView('list')}>
            <i className="fas fa-arrow-left"></i> Volver a la lista
          </button>
          <h2>{view === 'create' ? 'Crear Nuevo Formulario' : 'Editar Formulario'}</h2>
        </div>

        <div className="builder-container">
          <div className="builder-sidebar">
            <div className="builder-section">
              <h3>Configuración General</h3>
              <div className="form-group">
                <label>Título del Formulario *</label>
                <input
                  type="text"
                  placeholder="Ej: Solicitud de Ascenso a Sargento"
                  value={currentForm.title}
                  onChange={(e) => setCurrentForm({ ...currentForm, title: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Descripción</label>
                <textarea
                  placeholder="Describe el propósito de este formulario..."
                  value={currentForm.description}
                  onChange={(e) => setCurrentForm({ ...currentForm, description: e.target.value })}
                  rows="3"
                />
              </div>
              <div className="form-group">
                <label>Categoría</label>
                <select
                  value={currentForm.category}
                  onChange={(e) => setCurrentForm({ ...currentForm, category: e.target.value })}
                >
                  <option value="">Seleccionar categoría</option>
                  <option value="Recursos Humanos">Recursos Humanos</option>
                  <option value="Academia">Academia</option>
                  <option value="Operaciones">Operaciones</option>
                  <option value="Administración">Administración</option>
                  <option value="Otros">Otros</option>
                </select>
              </div>
            </div>

            <div className="builder-section">
              <h3>Configuración Avanzada</h3>
              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    checked={currentForm.settings.requireAuth}
                    onChange={(e) => setCurrentForm({
                      ...currentForm,
                      settings: { ...currentForm.settings, requireAuth: e.target.checked }
                    })}
                  />
                  <span>Requiere autenticación</span>
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={currentForm.settings.allowAnonymous}
                    onChange={(e) => setCurrentForm({
                      ...currentForm,
                      settings: { ...currentForm.settings, allowAnonymous: e.target.checked }
                    })}
                  />
                  <span>Permitir respuestas anónimas</span>
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={currentForm.settings.notifyOnSubmit}
                    onChange={(e) => setCurrentForm({
                      ...currentForm,
                      settings: { ...currentForm.settings, notifyOnSubmit: e.target.checked }
                    })}
                  />
                  <span>Notificar por email al recibir respuesta</span>
                </label>
              </div>
            </div>

            <div className="builder-section">
              <h3>Agregar Campos</h3>
              <div className="field-types-grid">
                {fieldTypes.map((type) => (
                  <button
                    key={type.value}
                    className="field-type-btn"
                    onClick={() => handleAddField(type.value)}
                    title={type.label}
                  >
                    <i className={`fas ${type.icon}`}></i>
                    <span>{type.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="builder-actions">
              <button className="btn-preview" onClick={() => setView('preview')}>
                <i className="fas fa-eye"></i> Vista Previa
              </button>
              <button 
                className="btn-save" 
                onClick={handleSaveForm}
                disabled={!currentForm.title || currentForm.fields.length === 0}
              >
                <i className="fas fa-save"></i> Guardar Formulario
              </button>
            </div>
          </div>

          <div className="builder-canvas">
            <div className="canvas-header">
              <h3>Constructor de Formulario</h3>
              <p>{currentForm.fields.length} campo(s) agregado(s)</p>
            </div>

            {currentForm.fields.length === 0 ? (
              <div className="canvas-empty">
                <i className="fas fa-layer-group"></i>
                <p>Agrega campos desde el panel izquierdo para construir tu formulario</p>
              </div>
            ) : (
              <div className="canvas-fields">
                {currentForm.fields.map((field, index) => (
                  <div 
                    key={field.id} 
                    className={`field-builder ${editingField === field.id ? 'editing' : ''}`}
                  >
                    <div className="field-header">
                      <div className="field-number">Campo {index + 1}</div>
                      <div className="field-controls">
                        <button 
                          onClick={() => handleMoveField(field.id, 'up')}
                          disabled={index === 0}
                          title="Mover arriba"
                        >
                          <i className="fas fa-arrow-up"></i>
                        </button>
                        <button 
                          onClick={() => handleMoveField(field.id, 'down')}
                          disabled={index === currentForm.fields.length - 1}
                          title="Mover abajo"
                        >
                          <i className="fas fa-arrow-down"></i>
                        </button>
                        <button 
                          onClick={() => setEditingField(editingField === field.id ? null : field.id)}
                          title={editingField === field.id ? 'Colapsar' : 'Expandir'}
                        >
                          <i className={`fas fa-chevron-${editingField === field.id ? 'up' : 'down'}`}></i>
                        </button>
                        <button 
                          onClick={() => handleDeleteField(field.id)}
                          className="btn-delete"
                          title="Eliminar"
                        >
                          <i className="fas fa-trash"></i>
                        </button>
                      </div>
                    </div>

                    {editingField === field.id && (
                      <div className="field-editor">
                        <div className="form-group">
                          <label>Etiqueta del Campo *</label>
                          <input
                            type="text"
                            placeholder="Ej: Nombre Completo"
                            value={field.label}
                            onChange={(e) => handleUpdateField(field.id, { label: e.target.value })}
                          />
                        </div>

                        <div className="form-group">
                          <label>Texto de Ayuda (Placeholder)</label>
                          <input
                            type="text"
                            placeholder="Ej: Ingrese su nombre completo"
                            value={field.placeholder}
                            onChange={(e) => handleUpdateField(field.id, { placeholder: e.target.value })}
                          />
                        </div>

                        {(field.type === 'select' || field.type === 'radio' || field.type === 'checkbox') && (
                          <div className="form-group">
                            <label>Opciones</label>
                            <div className="options-list">
                              {field.options.map((option, optIndex) => (
                                <div key={optIndex} className="option-item">
                                  <input
                                    type="text"
                                    placeholder={`Opción ${optIndex + 1}`}
                                    value={option}
                                    onChange={(e) => handleUpdateOption(field.id, optIndex, e.target.value)}
                                  />
                                  <button
                                    onClick={() => handleDeleteOption(field.id, optIndex)}
                                    className="btn-delete-option"
                                    disabled={field.options.length === 1}
                                  >
                                    <i className="fas fa-times"></i>
                                  </button>
                                </div>
                              ))}
                              <button
                                className="btn-add-option"
                                onClick={() => handleAddOption(field.id)}
                              >
                                <i className="fas fa-plus"></i> Agregar Opción
                              </button>
                            </div>
                          </div>
                        )}

                        <div className="form-group">
                          <label className="checkbox-label">
                            <input
                              type="checkbox"
                              checked={field.required}
                              onChange={(e) => handleUpdateField(field.id, { required: e.target.checked })}
                            />
                            <span>Campo obligatorio</span>
                          </label>
                        </div>
                      </div>
                    )}

                    <div className="field-preview">
                      <label>
                        {field.label || 'Sin etiqueta'} {field.required && <span className="required">*</span>}
                      </label>
                      {renderFieldPreview(field)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  return null
}

export default FormBuilderSection
