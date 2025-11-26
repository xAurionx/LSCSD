import { useState } from 'react'
import '../../styles/intranet/FormBuilderSection.css'

function FormBuilderSection() {
  const [view, setView] = useState('list') // 'list', 'create', 'edit', 'preview'
  const [forms, setForms] = useState([
    {
      id: 1,
      title: 'Solicitud de Ascenso a Sargento',
      description: 'Formulario para oficiales interesados en ascender a Sargento',
      fields: 5,
      submissions: 12,
      status: 'active',
      createdDate: '2025-11-15',
      category: 'Recursos Humanos'
    },
    {
      id: 2,
      title: 'Inscripción Academia de Policía',
      description: 'Formulario de inscripción para nuevos reclutas',
      fields: 8,
      submissions: 45,
      status: 'active',
      createdDate: '2025-11-10',
      category: 'Academia'
    },
    {
      id: 3,
      title: 'Solicitud de Vacaciones',
      description: 'Formulario interno para solicitar días de vacaciones',
      fields: 4,
      submissions: 67,
      status: 'active',
      createdDate: '2025-11-05',
      category: 'Recursos Humanos'
    }
  ])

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
    setEditingField(null)
  }

  const handleMoveField = (fieldId, direction) => {
    const index = currentForm.fields.findIndex(f => f.id === fieldId)
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === currentForm.fields.length - 1)
    ) {
      return
    }

    const newFields = [...currentForm.fields]
    const newIndex = direction === 'up' ? index - 1 : index + 1
    ;[newFields[index], newFields[newIndex]] = [newFields[newIndex], newFields[index]]
    
    setCurrentForm({ ...currentForm, fields: newFields })
  }

  const handleSaveForm = () => {
    const newForm = {
      id: Date.now(),
      ...currentForm,
      fields: currentForm.fields.length,
      submissions: 0,
      status: 'active',
      createdDate: new Date().toISOString().split('T')[0]
    }
    setForms([...forms, newForm])
    setView('list')
    console.log('Formulario guardado:', currentForm)
  }

  const handleAddOption = (fieldId) => {
    const field = currentForm.fields.find(f => f.id === fieldId)
    handleUpdateField(fieldId, {
      options: [...field.options, '']
    })
  }

  const handleUpdateOption = (fieldId, optionIndex, value) => {
    const field = currentForm.fields.find(f => f.id === fieldId)
    const newOptions = [...field.options]
    newOptions[optionIndex] = value
    handleUpdateField(fieldId, { options: newOptions })
  }

  const handleDeleteOption = (fieldId, optionIndex) => {
    const field = currentForm.fields.find(f => f.id === fieldId)
    handleUpdateField(fieldId, {
      options: field.options.filter((_, i) => i !== optionIndex)
    })
  }

  const renderFieldPreview = (field) => {
    switch (field.type) {
      case 'text':
      case 'email':
      case 'phone':
      case 'number':
        return <input type={field.type} placeholder={field.placeholder} disabled />
      case 'textarea':
        return <textarea placeholder={field.placeholder} rows="4" disabled />
      case 'date':
        return <input type="date" disabled />
      case 'select':
        return (
          <select disabled>
            <option>Seleccionar...</option>
            {field.options.map((opt, i) => (
              <option key={i}>{opt || `Opción ${i + 1}`}</option>
            ))}
          </select>
        )
      case 'radio':
        return (
          <div className="radio-group">
            {field.options.map((opt, i) => (
              <label key={i}>
                <input type="radio" name={`field-${field.id}`} disabled />
                <span>{opt || `Opción ${i + 1}`}</span>
              </label>
            ))}
          </div>
        )
      case 'checkbox':
        return (
          <div className="checkbox-group">
            {field.options.map((opt, i) => (
              <label key={i}>
                <input type="checkbox" disabled />
                <span>{opt || `Opción ${i + 1}`}</span>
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

        <div className="forms-grid">
          {forms.map((form) => (
            <div key={form.id} className="form-card">
              <div className="form-card-header">
                <div className="form-category">{form.category}</div>
                <div className={`form-status ${form.status}`}>
                  {form.status === 'active' ? 'Activo' : 'Inactivo'}
                </div>
              </div>
              <div className="form-card-body">
                <h3>{form.title}</h3>
                <p>{form.description}</p>
                <div className="form-stats">
                  <div className="stat">
                    <i className="fas fa-list"></i>
                    <span>{form.fields} campos</span>
                  </div>
                  <div className="stat">
                    <i className="fas fa-paper-plane"></i>
                    <span>{form.submissions} respuestas</span>
                  </div>
                  <div className="stat">
                    <i className="fas fa-calendar"></i>
                    <span>{form.createdDate}</span>
                  </div>
                </div>
              </div>
              <div className="form-card-actions">
                <button className="btn-action" title="Ver respuestas">
                  <i className="fas fa-inbox"></i> Respuestas
                </button>
                <button className="btn-action" title="Editar">
                  <i className="fas fa-edit"></i> Editar
                </button>
                <button className="btn-action" title="Vista previa">
                  <i className="fas fa-eye"></i> Vista
                </button>
                <button className="btn-action danger" title="Eliminar">
                  <i className="fas fa-trash"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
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
