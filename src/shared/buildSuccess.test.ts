import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import type { ArtifactItem, ProjectValidation } from './types.ts'
import { useWorkbenchStore, withoutBuildSuccess } from '../store/workbenchStore.ts'

function project(path: string): ProjectValidation {
  return {
    path,
    wrapperCommand: './gradlew',
    wrapperKind: 'gradlew',
    settingsFile: 'settings.gradle',
  }
}

describe('withoutBuildSuccess', () => {
  it('hides only the success card and succeeded label', () => {
    assert.deepEqual(withoutBuildSuccess({ banner: '构建成功', buildStatus: 'succeeded' }), {
      banner: null,
      buildStatus: 'idle',
    })
    assert.deepEqual(withoutBuildSuccess({ banner: '已打开 /tmp', buildStatus: 'failed' }), {
      banner: '已打开 /tmp',
      buildStatus: 'failed',
    })
  })

  it('clearLogs and a different project drop a finished success', () => {
    const store = useWorkbenchStore
    store.setState({
      banner: '构建成功',
      buildStatus: 'succeeded',
      logLines: [{ id: 1, line: 'ok', stream: 'stdout' }],
      project: project('/a'),
    })
    store.getState().clearLogs()
    assert.equal(store.getState().banner, null)
    assert.equal(store.getState().buildStatus, 'idle')
    assert.equal(store.getState().logLines.length, 0)

    store.setState({
      banner: '构建失败',
      buildStatus: 'failed',
      lastError: '构建失败',
      logLines: [{ id: 2, line: 'no', stream: 'stderr' }],
    })
    store.getState().clearLogs()
    assert.equal(store.getState().banner, null)
    assert.equal(store.getState().buildStatus, 'idle')
    assert.equal(store.getState().lastError, null)

    store.setState({ banner: '已打开 /tmp', buildStatus: 'idle', lastError: null })
    store.getState().clearLogs()
    assert.equal(store.getState().banner, '已打开 /tmp')
    assert.equal(store.getState().buildStatus, 'idle')

    store.setState({ banner: null, buildStatus: 'running', logLines: [{ id: 3, line: '…', stream: 'stdout' }] })
    store.getState().clearLogs()
    assert.equal(store.getState().buildStatus, 'running')
    assert.equal(store.getState().logLines.length, 0)

    store.setState({
      banner: '构建成功',
      buildStatus: 'succeeded',
      project: project('/a'),
    })
    store.getState().setProject(project('/a'))
    assert.equal(store.getState().banner, '构建成功')
    assert.equal(store.getState().buildStatus, 'succeeded')

    store.getState().setProject(project('/b'))
    assert.equal(store.getState().banner, null)
    assert.equal(store.getState().buildStatus, 'idle')
    assert.equal(store.getState().project?.path, '/b')
  })
})

describe('setArtifacts', () => {
  it('replaces the list and does not touch the banner', () => {
    const item: ArtifactItem = { path: '/tmp/app.apk', type: 'apk', size: 1, mtime: 1 }
    const store = useWorkbenchStore
    store.setState({ banner: '构建成功', artifacts: [] })
    store.getState().setArtifacts([item])
    assert.equal(store.getState().banner, '构建成功')
    assert.equal(store.getState().artifacts.length, 1)
  })
})
